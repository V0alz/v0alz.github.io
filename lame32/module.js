if (typeof Module === 'undefined') {
    Module = {};
}
Module['arguments'] = [
    '-nographic', '-M', 'pc', '-m', '512M', '-accel', 'tcg,tb-size=500',
    '-L', '/pack-rom/',
    '-nic', 'none',
    '-drive', 'if=none,id=usbdisk,format=raw,file=/lame32.img',
    '-device', 'qemu-xhci',
    '-device', 'usb-storage,drive=usbdisk,bootindex=0',
];
Module['locateFile'] = function(path) {
    return '/lame32/' + path;
};
Module['mainScriptUrlOrBlob'] = '/lame32/out.js';
