// Metro runs this as a raw prelude script, before InitializeCore and any other
// module (including expo/virtual/streams.js), so `require` is not available
// here and global.FormData must be set up with an inline implementation
// instead of `require('react-native/Libraries/Network/FormData')`.
// react-native's InitializeCore (setUpXHR.js) replaces this with the real,
// fully-featured FormData shortly after, since this property stays configurable.
if (typeof global.FormData === 'undefined') {
  function FormData() {
    this._parts = [];
  }
  FormData.prototype.append = function append(key, value) {
    this._parts.push([key, value]);
  };
  FormData.prototype.getAll = function getAll(key) {
    return this._parts.filter(function (part) { return part[0] === key; }).map(function (part) { return part[1]; });
  };
  FormData.prototype.getParts = function getParts() {
    return this._parts.map(function (part) {
      var name = part[0];
      var value = part[1];
      var headers = { 'content-disposition': 'form-data; name="' + name + '"' };
      if (typeof value === 'object' && !Array.isArray(value) && value) {
        if (typeof value.name === 'string') {
          headers['content-disposition'] += '; filename="' + encodeURIComponent(value.name.replace(/\//g, '_')) + '"';
        }
        if (typeof value.type === 'string') {
          headers['content-type'] = value.type;
        }
        var merged = {};
        for (var k in value) { merged[k] = value[k]; }
        merged.headers = headers;
        merged.fieldName = name;
        return merged;
      }
      return { string: String(value), headers: headers, fieldName: name };
    });
  };
  global.FormData = FormData;
}
