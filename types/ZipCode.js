sap.ui.define([
    "sap/ui/model/SimpleType",
    "sap/ui/model/ValidateException"          
], 
          function (SimpleType, ValidateException) {
    "use strict";
    return SimpleType.extend("anteric.training.types.ZipCode",{
        
        formatValue: function (oValue){
            return oValue;
        },
        parseValue: function (oValue) {
            return oValue;
        },
        validateValue: function (oValue) {
               
          if (!/^\d{5}$/.test(String(oValue))) {
                throw new ValidateException("Zip code must have 5 digits!")
         }
        }
    });
});