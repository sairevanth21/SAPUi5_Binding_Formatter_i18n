sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], function(Controller, MessageBox) {
    "use strict";

    return Controller.extend("anteric.training.Basecontroller", {

        onButtonPress: function(oEvent) {
            console.log(oEvent);
            console.log("Button was pressed");
            MessageBox.show("Button Pressed!");
        },

        onSubmit: function(oEvent) {
            console.log(oEvent);
            console.log("Submit button pressed");
            MessageBox.show("Submitted Successfully!");
        },
          onCBSelect : function (oEvent) {
            var oCheckBox = this.byId("idCheckBox");
            if(oCheckBox.getSelected()) {
                oCheckBox.setText("Yes");
            }else {
                oCheckBox.setText("No");
            }
        },onOpenDialog: function(oEvent){
            oEvent.getSource().getDependents()[0].open()
        //     let oView = this.getView()
        //     if(!this.byId("demoDialog"))
        //     //Load the Fragment Dialog Once
        //         Fragment.load({
        //             id: oView.getId(),
        //             name: "anteric.training.view.fragments.Dialog",
        //             type: "XML",
        //             controller: this
        //         }).then(function(oDialog){
        //             oView.addDependent(oDialog)
        //             oDialog.open();   
        //         })
        //         else{
        //             this.byId("demoDialog").open()
        //         }
        },
        onCloseDialog: function(oEvent){
        //     let oDialog = this.byId("demoDialog");
        //     if (oDialog) {
        //         oDialog.close();
        //     }
        oEvent.getSource().getParent().close()
        }
    });
    });