sap.ui.define([], function(){
    "use strict";
    return {
        salutation:function(sGender){
            return sGender ==="female" ? "Mrs.":"Mr";

        },
        genderIcon:function(sGender){
            return sGender === "female" ? "img/female.png":"img/male.png";
        },

        calculate:function(seatMax, seatOcc) {
            return (seatMax - seatOcc) + "seats available"

        }
    }
})