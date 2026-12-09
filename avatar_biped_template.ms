/*
    3ds Max MAXScript avatar rig starter
    Assumption: 1 scene unit = 1 cm. Run in a clean scene, or rename existing
    Bip001 roots before running so the newly created Biped can be identified.

    Optional Morpher source:
      Select the base head mesh before running.
      Put matching-topology target meshes in the scene named:
        AV_JawOpen, AV_MouthSmile, AV_EyeBlink_L, AV_EyeBlink_R
*/

(
    local sourceHead = undefined
    if selection.count > 0 do sourceHead = selection[1]

    local nodesBefore = objects as array

    frameRate = 30
    animationRange = interval 0f 120f

    biped.createNew 170.0 0 0 0 0

    local newBipedNodes = for obj in objects where (findItem nodesBefore obj) == 0 collect obj
    local bipRoot = undefined
    for obj in newBipedNodes while bipRoot == undefined do
    (
        if matchPattern obj.name pattern:"Bip*" and obj.parent == undefined do bipRoot = obj
    )

    if bipRoot == undefined do
        throw "Could not identify the new Biped root. Rename existing Bip* roots and run again."

    local attachmentSpecs = #(
        #("ATT_Pelvis", #pelvis),
        #("ATT_Spine", #spine),
        #("ATT_Neck", #neck),
        #("ATT_Head", #head),
        #("ATT_UpperArm_L", #lArm),
        #("ATT_Forearm_L", #lForeArm),
        #("ATT_Hand_L", #lHand),
        #("ATT_UpperArm_R", #rArm),
        #("ATT_Forearm_R", #rForeArm),
        #("ATT_Hand_R", #rHand)
    )

    for spec in attachmentSpecs do
    (
        local bodyNode = biped.getNode bipRoot spec[2]
        if bodyNode != undefined do
        (
            local attachment = Point name:spec[1] size:5 box:false cross:true
            attachment.pos = bodyNode.transform.translation
            attachment.parent = bodyNode
        )
    )

    local spineNode = biped.getNode bipRoot #spine
    local headNode = biped.getNode bipRoot #head
    local leftArmNode = biped.getNode bipRoot #lArm
    local rightArmNode = biped.getNode bipRoot #rArm

    if spineNode == undefined or headNode == undefined or leftArmNode == undefined or rightArmNode == undefined do
        throw "The generated Biped is missing one or more expected body parts."

    local baseSpinePos = biped.getTransform spineNode #pos
    local baseHeadRot = biped.getTransform headNode #rotation
    local baseLeftArmRot = biped.getTransform leftArmNode #rotation
    local baseRightArmRot = biped.getTransform rightArmNode #rotation

    local spineKeys = #(
        #(0, 0.0), #(30, 0.25), #(60, 0.0), #(90, 0.25), #(120, 0.0)
    )
    for key in spineKeys do
    (
        at time (key[1] * ticksPerFrame)
        (
            biped.setTransform spineNode #pos (baseSpinePos + [0, 0, key[2]]) true
        )
    )

    local headKeys = #(
        #(0, 0.0), #(30, 1.5), #(60, -1.0), #(90, 1.0), #(120, 0.0)
    )
    for key in headKeys do
    (
        at time (key[1] * ticksPerFrame)
        (
            biped.setTransform headNode #rotation ((quat key[2] [1, 0, 0]) * baseHeadRot) true
        )
    )

    local leftArmKeys = #(
        #(0, 0.0), #(30, 2.0), #(60, 0.0), #(90, -1.5), #(120, 0.0)
    )
    for key in leftArmKeys do
    (
        at time (key[1] * ticksPerFrame)
        (
            biped.setTransform leftArmNode #rotation ((quat key[2] [0, 1, 0]) * baseLeftArmRot) true
        )
    )

    local rightArmKeys = #(
        #(0, 0.0), #(30, -1.5), #(60, 0.0), #(90, 2.0), #(120, 0.0)
    )
    for key in rightArmKeys do
    (
        at time (key[1] * ticksPerFrame)
        (
            biped.setTransform rightArmNode #rotation ((quat key[2] [0, 1, 0]) * baseRightArmRot) true
        )
    )

    local morphMod = undefined
    local jawChannel = 0
    local smileChannel = 0
    local blinkLeftChannel = 0
    local blinkRightChannel = 0

    if sourceHead != undefined and isValidNode sourceHead do
    (
        morphMod = Morpher()
        addModifier sourceHead morphMod

        local morphSpecs = #(
            #("JawOpen", "AV_JawOpen"),
            #("MouthSmile", "AV_MouthSmile"),
            #("EyeBlink_L", "AV_EyeBlink_L"),
            #("EyeBlink_R", "AV_EyeBlink_R")
        )

        for i = 1 to morphSpecs.count do
        (
            local targetNode = getNodeByName morphSpecs[i][2]
            if targetNode != undefined do
            (
                WM3_MC_BuildFromNode morphMod i targetNode
                WM3_MC_SetName morphMod i morphSpecs[i][1]
                case morphSpecs[i][1] of
                (
                    "JawOpen": jawChannel = i
                    "MouthSmile": smileChannel = i
                    "EyeBlink_L": blinkLeftChannel = i
                    "EyeBlink_R": blinkRightChannel = i
                )
            )
        )

        local jawKeys = #(
            #(0, 0.0), #(12, 22.0), #(20, 0.0),
            #(48, 18.0), #(56, 0.0), #(84, 24.0), #(92, 0.0),
            #(120, 0.0)
        )
        if jawChannel > 0 do
        (
            for key in jawKeys do
                at time (key[1] * ticksPerFrame) (WM3_MC_SetValue morphMod jawChannel key[2])
        )

        local smileKeys = #(
            #(0, 0.0), #(30, 0.0), #(45, 28.0), #(75, 28.0), #(100, 0.0), #(120, 0.0)
        )
        if smileChannel > 0 do
        (
            for key in smileKeys do
                at time (key[1] * ticksPerFrame) (WM3_MC_SetValue morphMod smileChannel key[2])
        )

        local blinkKeys = #(
            #(0, 0.0), #(34, 0.0), #(36, 100.0), #(39, 0.0),
            #(78, 0.0), #(80, 100.0), #(83, 0.0), #(120, 0.0)
        )
        if blinkLeftChannel > 0 do
        (
            for key in blinkKeys do
                at time (key[1] * ticksPerFrame) (WM3_MC_SetValue morphMod blinkLeftChannel key[2])
        )
        if blinkRightChannel > 0 do
        (
            for key in blinkKeys do
                at time (key[1] * ticksPerFrame) (WM3_MC_SetValue morphMod blinkRightChannel key[2])
        )
    )

    sliderTime = 0f
    select bipRoot
    format "Biped starter created: %. Head Morpher targets are only added when matching target meshes are present.\n" bipRoot.name
)
