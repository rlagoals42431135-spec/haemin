gdjs._51Code = {};
gdjs._51Code.localVariables = [];
gdjs._51Code.idToCallbackMap = new Map();
gdjs._51Code.GDNewPanelSpriteObjects1= [];
gdjs._51Code.GDNewPanelSpriteObjects2= [];
gdjs._51Code.GDNewSprite3Objects1= [];
gdjs._51Code.GDNewSprite3Objects2= [];
gdjs._51Code.GDNewSprite4Objects1= [];
gdjs._51Code.GDNewSprite4Objects2= [];


gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs._51Code.GDNewSprite3Objects1});
gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs._51Code.GDNewSprite4Objects1});
gdjs._51Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._51Code.GDNewSprite3Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._51Code.GDNewSprite4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSprite3Objects1Objects, gdjs._51Code.mapOfGDgdjs_9546_959551Code_9546GDNewSprite4Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "기물3", false);
}
}

}


};

gdjs._51Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._51Code.GDNewPanelSpriteObjects1.length = 0;
gdjs._51Code.GDNewPanelSpriteObjects2.length = 0;
gdjs._51Code.GDNewSprite3Objects1.length = 0;
gdjs._51Code.GDNewSprite3Objects2.length = 0;
gdjs._51Code.GDNewSprite4Objects1.length = 0;
gdjs._51Code.GDNewSprite4Objects2.length = 0;

gdjs._51Code.eventsList0(runtimeScene);
gdjs._51Code.GDNewPanelSpriteObjects1.length = 0;
gdjs._51Code.GDNewPanelSpriteObjects2.length = 0;
gdjs._51Code.GDNewSprite3Objects1.length = 0;
gdjs._51Code.GDNewSprite3Objects2.length = 0;
gdjs._51Code.GDNewSprite4Objects1.length = 0;
gdjs._51Code.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['_51Code'] = gdjs._51Code;
