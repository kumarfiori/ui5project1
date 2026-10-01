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

            var items = ["1", "2", "3", "4"];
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
            },
            {
                "EBELN": "1010",
                "EBELP": "0020",
                "MATNR": "110",
                "NETPR": "120.00"
            },
            {
                "EBELN": "1020",
                "EBELP": "0010",
                "MATNR": "101",
                "NETPR": "90.00"
            },
            {
                "EBELN": "1030",
                "EBELP": "0010",
                "MATNR": "102",
                "NETPR": "160.00"
            },
            {
                "EBELN": "1030",
                "EBELP": "0020",
                "MATNR": "110",
                "NETPR": "95.00"
            },
            {
                "EBELN": "1030",
                "EBELP": "0030",
                "MATNR": "101",
                "NETPR": "110.00"
            }]

            var oModel = new JSONModel(salesinfo);
            this.getView().setModel(oModel, "SalesModel");
            var datalen = this.getView().getModel("SalesModel").getData().length;
            var discount = this.getView().getModel("SalesModel").getData()[0].NETPR;

            for (let i = 0; i <= datalen; i++) {

                // console.log( this.getView().getModel("SalesModel").getData()[i].NETPR );


                var netPrice = parseFloat(oModel.getProperty("/" + i + "/NETPR"));
                var discountRate = netPrice > 100 ? 0.10 : 0.05;
                var discountPrice = (netPrice - (netPrice * discountRate)).toFixed(2);

                oModel.setProperty("/" + i + "/DISCOUNT", discountPrice);
               
                var stockavl = netPrice > 150 ? "A" : "NA";
                oModel.setProperty("/" + i + "/STKAVAIL", stockavl);

                //oModel.getProperty("/" + i + "/STKAVAIL") = A ? sap.ui.core.ValueState.Error: sap.ui.core.ValueState.console.warn;

            }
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
        },
        onEditClick(){
           // sap.ui.define(["sap/m/MessageBox"], function (MessageBox) {
                MessageBox.show(
                    "This message should appear in the message box.", {
                    icon: MessageBox.Icon.INFORMATION,
                    title: "My message box title",
                    actions: [MessageBox.Action.YES, MessageBox.Action.NO],
                    emphasizedAction: MessageBox.Action.YES,
                    onClose: function (oAction) { / * do something * / }
                }
                );
          //  });
        }
    });
});