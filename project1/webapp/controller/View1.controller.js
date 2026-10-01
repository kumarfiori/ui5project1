sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], (Controller, MessageBox, MessageToast, JSONModel) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {
        onInit() {

            var student0 = {
                "StudentID": "Kumar",
                "StudentEdu": "Mtech",
                "StudentStream": "Sci"
            };
            var student1 = {
                "StudentID": "Chaitanya",
                "StudentEdu": "Btech",
                "StudentStream": "Computer Sci"
            };
            var student2 = {
                "StudentID": "Sathish",
                "StudentEdu": "Phd",
                "StudentStream": "Phy"
            };

            var studArray = ["Kumar", "Sathish", "Chaitanya"];
            var studentInfo = [student0, student1, student2];
            var studentInfo = [{
                "StudentID": "Kumar",
                "StudentEdu": "Mtech",
                "StudentStream": "Sci"
            },
            {
                "StudentID": "Chaitanya",
                "StudentEdu": "Btech",
                "StudentStream": "Computer Sci"
            },
            {
                "StudentID": "Sathish",
                "StudentEdu": "Phd",
                "StudentStream": "Phy"
            }];

            var items = ["1","2","3","4"];
            let salesinfo = [{
                "EBELN": "1000",
                "EBELP": "0010",
                "MATNR": "101",
                "NETPR": "100.00"
            },
            {
                "EBELN": "1010",
                "EBELP": "0010",
                "MATNR": "102",
                "NETPR": "110.00"
            }]

            var oModel = new JSONModel(salesinfo);
            this.getView().setModel(oModel,"SalesModel");
        },
        onSearch() { },
        onchange() { },
        onClick: function (oEvt) {
            console.log("{i18n>text1}");
            //alert("Button was clicked by user");
            var input1 = this.getView().byId("_IDGenInput").mProperties.value;
            var input2 = this.getView().byId("_IDGenInput").getValue();
            MessageBox.show(input1 + "{i18n>text1}");
            //MessageToast.show("Message Toast");
        },
        onPress() {
            MessageBox.show("You have successfully submitted")
        }
    });
});