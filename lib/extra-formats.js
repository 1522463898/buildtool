/* extra-formats 已移至后端 PHP（api/lib/ExtraFormats.php）*/
/* 空壳文件，防止 index.html 引用 404 */
var ExtraFormats = {
    parseSibi: function(t) { throw new Error('已移至后端'); },
    parseReb: function(d, cb) { cb(new Error('已移至后端'), null); },
    parseQingxu: function(t) { throw new Error('已移至后端'); },
    parseTimebuilder: function(t) { throw new Error('已移至后端'); },
    parseKbdx: function(d, cb) { cb(new Error('已移至后端'), null); },
    parseIbi: function(d, cb) { cb(new Error('已移至后端'), null); },
    parseTibi: function(d, cb) { cb(new Error('已移至后端'), null); },
    parseBds: function(d, cb) { cb(new Error('已移至后端'), null); },
    parseBcf: function(d, cb) { cb(new Error('已移至后端'), null); },
    generateSibi: function(b) { throw new Error('已移至后端'); },
    generateQingxu: function(b) { throw new Error('已移至后端'); },
    generateTimebuilder: function(b) { throw new Error('已移至后端'); },
    generateReb: function(b, cb) { cb(new Error('已移至后端'), null); },
    generateKbdx: function(b, cb) { cb(new Error('已移至后端'), null); },
    generateIbi: function(b, cb) { cb(new Error('已移至后端'), null); },
    generateBds: function(b, cb) { cb(new Error('已移至后端'), null); },
    detectJsonVariant: function(j) { return null; }
};
