Java.perform(function() {
    try {
        console.log("[*] 开始寻找并Hook签名函数...");
        
        // 先检查类是否存在
        Java.enumerateLoadedClasses({
            onMatch: function(className) {
                if (className.includes("autohome")) {
                    console.log("[+] 发现可能相关的类: " + className);
                }
            },
            onComplete: function() {}
        });
        
        // 添加延迟等待类加载完成
        setTimeout(function() {
            try {
                let AHAPIHelper = Java.use("com.autohome.ahkit.AHAPIHelper");
                console.log("[+] 成功找到AHAPIHelper类");
                
                // 打印所有方法
                var methods = AHAPIHelper.class.getDeclaredMethods();
                console.log("[*] AHAPIHelper类的方法列表:");
                for (var i = 0; i < methods.length; i++) {
                    console.log("    " + methods[i].toString());
                }
                
                // Hook toSign方法
                AHAPIHelper["toSign"].implementation = function (context, map) {
                    console.log("[+] AHAPIHelper.toSign被调用");
                    console.log("[+] 参数context类型: " + context.getClass().getName());
                    
                    // 打印map内容
                    if (map != null) {
                        console.log("[+] map内容:");
                        var keys = map.keySet().toArray();
                        for (var i = 0; i < keys.length; i++) {
                            var key = keys[i];
                            var value = map.get(key);
                            console.log("    " + key + " => " + value);
                        }
                    } else {
                        console.log("[+] map参数为null");
                    }
                    
                    // 调用原始方法并捕获结果
                    var result;
                    try {
                        result = this["toSign"](context, map);
                        console.log("[+] AHAPIHelper.toSign返回结果: " + result);
                    } catch (e) {
                        console.log("[!] 原始方法执行异常: " + e);
                    }
                    
                    return result;
                };
                console.log("[+] toSign方法Hook成功");
            } catch (e) {
                console.log("[!] Hook失败: " + e);
            }
        }, 2000); // 延迟2秒等待类加载
    } catch (e) {
        console.log("[!] 脚本执行异常: " + e);
    }
});