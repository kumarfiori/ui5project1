sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], (Controller,MessageBox,MessageToast) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {
       // onInit() {
       // }
       onClick:function(oEvt){
        console.log("Button Clicked");
        //alert("Button was clicked by user");
        var input1=this.getView().byId("_IDGenInput").mProperties.value;
        var input2=this.getView().byId("_IDGenInput").getValue();
        MessageBox.show(input1 + " clicked button");
        //MessageToast.show("Message Toast");
       }
    });
});