Java.perform(function() {
    let SecurityUtil = Java.use("com.autohome.ahkit.utils.SecurityUtil");
    SecurityUtil["encode3Des"].implementation = function (context, str) {
        console.log(`SecurityUtil.encode3Des is called: context=${context}, str=${str}`);
        let result = this["encode3Des"](context, str);
        console.log(`SecurityUtil.encode3Des result=${result}`);
        return result;
    };
})
