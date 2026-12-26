var ManseryeokApp = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // node_modules/manseryeok/dist/constants.js
  var require_constants = __commonJS({
    "node_modules/manseryeok/dist/constants.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.DAY_PILLAR_ANCHOR = exports.TEN_GOD_HANJA = exports.ELEMENT_CONTROLS = exports.ELEMENT_GENERATES = exports.MONTH_BRANCHES = exports.BRANCH_MAIN_STEM = exports.BRANCH_ELEMENTS = exports.STEM_ELEMENTS = exports.FIVE_ELEMENTS = exports.YIN_YANG = exports.EARTHLY_BRANCHES_HANJA = exports.EARTHLY_BRANCHES = exports.HEAVENLY_STEMS_HANJA = exports.HEAVENLY_STEMS = void 0;
      exports.HEAVENLY_STEMS = ["\uAC11", "\uC744", "\uBCD1", "\uC815", "\uBB34", "\uAE30", "\uACBD", "\uC2E0", "\uC784", "\uACC4"];
      exports.HEAVENLY_STEMS_HANJA = [
        "\u7532",
        "\u4E59",
        "\u4E19",
        "\u4E01",
        "\u620A",
        "\u5DF1",
        "\u5E9A",
        "\u8F9B",
        "\u58EC",
        "\u7678"
      ];
      exports.EARTHLY_BRANCHES = [
        "\uC790",
        "\uCD95",
        "\uC778",
        "\uBB18",
        "\uC9C4",
        "\uC0AC",
        "\uC624",
        "\uBBF8",
        "\uC2E0",
        "\uC720",
        "\uC220",
        "\uD574"
      ];
      exports.EARTHLY_BRANCHES_HANJA = [
        "\u5B50",
        "\u4E11",
        "\u5BC5",
        "\u536F",
        "\u8FB0",
        "\u5DF3",
        "\u5348",
        "\u672A",
        "\u7533",
        "\u9149",
        "\u620C",
        "\u4EA5"
      ];
      exports.YIN_YANG = ["\uC591", "\uC74C"];
      exports.FIVE_ELEMENTS = ["\uBAA9", "\uD654", "\uD1A0", "\uAE08", "\uC218"];
      exports.STEM_ELEMENTS = [
        "\uBAA9",
        "\uBAA9",
        "\uD654",
        "\uD654",
        "\uD1A0",
        "\uD1A0",
        "\uAE08",
        "\uAE08",
        "\uC218",
        "\uC218"
      ];
      exports.BRANCH_ELEMENTS = [
        "\uC218",
        // 자
        "\uD1A0",
        // 축
        "\uBAA9",
        // 인
        "\uBAA9",
        // 묘
        "\uD1A0",
        // 진
        "\uD654",
        // 사
        "\uD654",
        // 오
        "\uD1A0",
        // 미
        "\uAE08",
        // 신
        "\uAE08",
        // 유
        "\uD1A0",
        // 술
        "\uC218"
        // 해
      ];
      exports.BRANCH_MAIN_STEM = {
        \uC790: "\uACC4",
        \uCD95: "\uAE30",
        \uC778: "\uAC11",
        \uBB18: "\uC744",
        \uC9C4: "\uBB34",
        \uC0AC: "\uBCD1",
        \uC624: "\uC815",
        \uBBF8: "\uAE30",
        \uC2E0: "\uACBD",
        \uC720: "\uC2E0",
        \uC220: "\uBB34",
        \uD574: "\uC784"
      };
      exports.MONTH_BRANCHES = {
        1: "\uC778",
        2: "\uBB18",
        3: "\uC9C4",
        4: "\uC0AC",
        5: "\uC624",
        6: "\uBBF8",
        7: "\uC2E0",
        8: "\uC720",
        9: "\uC220",
        10: "\uD574",
        11: "\uC790",
        12: "\uCD95"
      };
      exports.ELEMENT_GENERATES = {
        \uBAA9: "\uD654",
        \uD654: "\uD1A0",
        \uD1A0: "\uAE08",
        \uAE08: "\uC218",
        \uC218: "\uBAA9"
      };
      exports.ELEMENT_CONTROLS = {
        \uBAA9: "\uD1A0",
        \uD1A0: "\uC218",
        \uC218: "\uD654",
        \uD654: "\uAE08",
        \uAE08: "\uBAA9"
      };
      exports.TEN_GOD_HANJA = {
        \uBE44\uACAC: "\u6BD4\u80A9",
        \uAC81\uC7AC: "\u52AB\u8CA1",
        \uC2DD\uC2E0: "\u98DF\u795E",
        \uC0C1\uAD00: "\u50B7\u5B98",
        \uD3B8\uC7AC: "\u504F\u8CA1",
        \uC815\uC7AC: "\u6B63\u8CA1",
        \uD3B8\uAD00: "\u504F\u5B98",
        \uC815\uAD00: "\u6B63\u5B98",
        \uD3B8\uC778: "\u504F\u5370",
        \uC815\uC778: "\u6B63\u5370"
      };
      exports.DAY_PILLAR_ANCHOR = {
        year: 1992,
        month: 10,
        day: 24,
        ganjiIndex: 9
      };
    }
  });

  // node_modules/manseryeok/dist/validation.js
  var require_validation = __commonJS({
    "node_modules/manseryeok/dist/validation.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.assertIntegerInRange = assertIntegerInRange;
      exports.assertFiniteNumber = assertFiniteNumber;
      exports.assertBoolean = assertBoolean;
      exports.assertOptionalBoolean = assertOptionalBoolean;
      exports.assertHeavenlyStem = assertHeavenlyStem;
      exports.assertEarthlyBranch = assertEarthlyBranch;
      exports.assertPillar = assertPillar;
      exports.assertGender = assertGender;
      exports.assertDayBoundary = assertDayBoundary;
      var constants_1 = require_constants();
      function assertIntegerInRange(value, min, max, name) {
        if (typeof value !== "number" || !Number.isInteger(value)) {
          throw new RangeError(`${name}\uC740 \uC815\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
        if (value < min || value > max) {
          throw new RangeError(`${name}\uC740 ${min}~${max} \uBC94\uC704\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${value}`);
        }
      }
      function assertFiniteNumber(value, name) {
        if (typeof value !== "number" || !Number.isFinite(value)) {
          throw new RangeError(`${name}\uC740 \uC720\uD55C\uD55C \uC22B\uC790\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
      }
      function assertBoolean(value, name) {
        if (typeof value !== "boolean") {
          throw new TypeError(`${name}\uC740 boolean \uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
      }
      function assertOptionalBoolean(value, name) {
        if (value !== void 0) {
          assertBoolean(value, name);
        }
      }
      function assertHeavenlyStem(value, name = "\uCC9C\uAC04") {
        if (typeof value !== "string" || !constants_1.HEAVENLY_STEMS.includes(value)) {
          throw new RangeError(`${name}\uC740 \uC720\uD6A8\uD55C \uCC9C\uAC04\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
      }
      function assertEarthlyBranch(value, name = "\uC9C0\uC9C0") {
        if (typeof value !== "string" || !constants_1.EARTHLY_BRANCHES.includes(value)) {
          throw new RangeError(`${name}\uC740 \uC720\uD6A8\uD55C \uC9C0\uC9C0\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
      }
      function assertPillar(value, name = "\uAE30\uB465") {
        if (value === null || typeof value !== "object") {
          throw new TypeError(`${name}\uC740 \uAC1D\uCCB4\uC5EC\uC57C \uD569\uB2C8\uB2E4.`);
        }
        const pillar = value;
        assertHeavenlyStem(pillar.heavenlyStem, `${name}.heavenlyStem`);
        assertEarthlyBranch(pillar.earthlyBranch, `${name}.earthlyBranch`);
      }
      function assertGender(value, name = "\uC131\uBCC4(gender)") {
        if (value !== "male" && value !== "female") {
          throw new RangeError(`${name}\uC740 'male' \uB610\uB294 'female' \uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
      }
      function assertDayBoundary(value, name = "\uC77C \uACBD\uACC4(dayBoundary)") {
        if (value !== "midnight" && value !== "jasi" && value !== "splitJasi") {
          throw new RangeError(`${name}\uB294 'midnight', 'jasi', 'splitJasi' \uC911 \uD558\uB098\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
      }
    }
  });

  // node_modules/manseryeok/dist/elements.js
  var require_elements = __commonJS({
    "node_modules/manseryeok/dist/elements.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getHeavenlyStemYinYang = getHeavenlyStemYinYang;
      exports.getHeavenlyStemElement = getHeavenlyStemElement2;
      exports.getEarthlyBranchYinYang = getEarthlyBranchYinYang;
      exports.getEarthlyBranchElement = getEarthlyBranchElement2;
      var constants_1 = require_constants();
      var validation_1 = require_validation();
      function getHeavenlyStemYinYang(stem) {
        (0, validation_1.assertHeavenlyStem)(stem);
        return constants_1.HEAVENLY_STEMS.indexOf(stem) % 2 === 0 ? "\uC591" : "\uC74C";
      }
      function getHeavenlyStemElement2(stem) {
        (0, validation_1.assertHeavenlyStem)(stem);
        return constants_1.STEM_ELEMENTS[constants_1.HEAVENLY_STEMS.indexOf(stem)];
      }
      function getEarthlyBranchYinYang(branch) {
        (0, validation_1.assertEarthlyBranch)(branch);
        return constants_1.EARTHLY_BRANCHES.indexOf(branch) % 2 === 0 ? "\uC591" : "\uC74C";
      }
      function getEarthlyBranchElement2(branch) {
        (0, validation_1.assertEarthlyBranch)(branch);
        return constants_1.BRANCH_ELEMENTS[constants_1.EARTHLY_BRANCHES.indexOf(branch)];
      }
    }
  });

  // node_modules/manseryeok/dist/calendar/lunar-data.js
  var require_lunar_data = __commonJS({
    "node_modules/manseryeok/dist/calendar/lunar-data.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.LUNAR_BASE_UTC_MS = exports.LUNAR_MAX_YEAR = exports.LUNAR_MIN_YEAR = void 0;
      exports.getLeapMonth = getLeapMonth;
      exports.getLeapMonthDays = getLeapMonthDays;
      exports.getLunarMonthDays = getLunarMonthDays;
      exports.getLunarYearDays = getLunarYearDays;
      var validation_1 = require_validation();
      var LUNAR_DATA = [
        25904,
        92828,
        23200,
        43856,
        76632,
        11104,
        41840,
        21221,
        53600,
        58544,
        87331,
        55968,
        88907,
        22224,
        10976,
        106967,
        41680,
        53584,
        117076,
        46368,
        112268,
        44448,
        21968,
        75193,
        17840,
        41648,
        107189,
        43344,
        46368,
        92833,
        43872,
        87468,
        19312,
        17776,
        86391,
        21168,
        26960,
        92500,
        23200,
        109388,
        42720,
        19168,
        107752,
        42336,
        53920,
        60070,
        54608,
        22176,
        103842,
        38352,
        84699,
        18864,
        42192,
        118999,
        45728,
        46416,
        27987,
        11680,
        38320,
        71025,
        18864,
        107641,
        25776,
        27280,
        109222,
        27472,
        11104,
        43746,
        37744,
        84331,
        51552,
        58544,
        92455,
        55968,
        23248,
        71379,
        9952,
        37600,
        103122,
        51536,
        119897,
        46240,
        46736,
        87462,
        21936,
        9680,
        42418,
        37552,
        108858,
        26960,
        29856,
        111784,
        43872,
        21424,
        11124,
        9584,
        21168,
        86705,
        26960,
        92761,
        23200,
        43856,
        83669,
        19168,
        42352,
        83171,
        53920,
        121163,
        46416,
        22176,
        103847,
        38352,
        19168,
        43444,
        42192,
        53840,
        109217,
        46416,
        87641,
        11680,
        38320,
        82805,
        18800,
        42160,
        107700,
        27280,
        109900,
        23376,
        11104,
        103656,
        37616,
        18800,
        26980,
        54432,
        125516,
        54928,
        22224,
        76634,
        9952,
        37600,
        51926,
        51536,
        54432,
        111778,
        46480,
        87756,
        21936,
        9680,
        102839,
        37552,
        43344,
        110933,
        27808,
        44368,
        76641,
        19376,
        75129,
        9584,
        21168,
        43686,
        59728,
        27296,
        105123,
        43856,
        84827,
        19168,
        42352,
        86231,
        53856,
        55632,
        87381,
        22176,
        38608,
        71122,
        19168,
        107706,
        42192,
        53840,
        119446,
        46416,
        13728,
        43938,
        38320,
        84412,
        18800,
        42160,
        45752,
        27216,
        27968,
        109396,
        11104,
        37744,
        21234,
        18800,
        25833,
        54432,
        59984,
        92822,
        22224,
        11104,
        99811,
        37600,
        51579,
        43344,
        54432,
        55976,
        46416,
        22192,
        11700,
        9680,
        37584,
        53938,
        43344,
        46297,
        27296,
        44368,
        22358,
        19376,
        9648,
        83315,
        21168,
        108875,
        59728,
        27296,
        44456,
        39760,
        19296,
        43748,
        42224,
        21088,
        119394,
        54608,
        88730,
        22176,
        38608,
        84438,
        18912,
        42192,
        54484,
        53840,
        54587,
        46400,
        46496,
        103848,
        38320,
        18864,
        43380,
        42160,
        43600,
        59985,
        27968,
        44475,
        11104,
        37744,
        19190,
        18800,
        25776,
        29859,
        55888,
        27483,
        22224,
        10976,
        37863,
        37600,
        51552,
        119125,
        54432,
        55888,
        87379,
        22176,
        42919,
        42448,
        37584,
        43702,
        43344,
        46240,
        47780,
        44368,
        21920,
        101282,
        42416,
        21367,
        21168,
        26928,
        94549,
        27296,
        44368,
        23379,
        19296,
        42472,
        42208,
        53856,
        60006,
        54560,
        55968,
        91812,
        22224,
        19168,
        43475,
        42192,
        53943,
        45648,
        54560,
        120133,
        46496,
        21968,
        21939,
        18864,
        25975,
        42160,
        43600,
        46678,
        27936,
        44448,
        23396,
        37744,
        18800,
        26995,
        25808,
        27303,
        55888,
        23200,
        44741,
        43744,
        37600,
        53987,
        51552,
        119896,
        54432,
        54608,
        88406,
        22176,
        42704,
        21972,
        21200,
        43344,
        117075,
        46240,
        111783,
        44368,
        21920,
        107429,
        42416,
        21168,
        45427,
        26928,
        27321,
        27296,
        43856,
        20310,
        19296,
        42352,
        21220,
        53600,
        59696,
        29987,
        55968,
        88743,
        22224,
        19168,
        106965,
        41680,
        53584,
        55892,
        46368,
        54953,
        44448,
        21968,
        76214,
        17840,
        41648,
        45749,
        43344,
        46368,
        109346,
        44384,
        87399,
        21360,
        17776,
        25973,
        21168,
        26960,
        31059,
        23200,
        43882,
        42704,
        19168,
        42726,
        42336,
        53920,
        60069,
        54608,
        23200,
        46755,
        42704,
        19415,
        19120,
        43216,
        54613,
        45728,
        46416,
        23892,
        19872,
        38352,
        21874,
        18864,
        43382,
        25776,
        27280,
        47780,
        27472,
        11168,
        43874,
        37744,
        21222,
        53600,
        58544,
        27941,
        55952,
        23376,
        14035,
        10976,
        41696,
        58066,
        51536,
        54614,
        46368,
        46736,
        23972,
        21968,
        9680,
        42419,
        41648,
        108727,
        43344,
        46240,
        111269,
        44368,
        21936,
        11124,
        9584,
        21241,
        21168,
        26960,
        27990,
        23200,
        43856,
        22228,
        19168,
        42352,
        83299,
        53920,
        125095,
        54608,
        23200,
        44453,
        38352,
        19168,
        43700,
        42192,
        53944,
        45712,
        46416,
        22359,
        11680,
        38352,
        19829,
        18864,
        42160,
        107699,
        27280,
        44440,
        27472,
        11104,
        103269,
        37744,
        18800,
        26980,
        58528,
        60010,
        55952,
        23248,
        76502,
        10976,
        37600,
        51925,
        51536,
        54432,
        119971,
        46736,
        22439,
        21936,
        9680,
        38325,
        37552,
        43344,
        55636,
        46240,
        46416,
        27986,
        21936,
        10102,
        9584,
        21168,
        43685,
        59728,
        27296,
        47779,
        43856,
        19416,
        19168,
        42352,
        21717,
        53856,
        55632,
        91476,
        22176,
        39632,
        21970,
        19168,
        42422,
        42192,
        53840,
        55957,
        46416,
        22176,
        44450,
        38352,
        19383,
        18864,
        42160,
        46261,
        27280,
        44352,
        47956,
        11104,
        38320,
        21362,
        18800,
        25958,
        58528,
        59984,
        92821,
        23376,
        11104,
        101091,
        37600,
        116951,
        51536,
        54432,
        120998,
        46736,
        22224,
        75188,
        9680,
        37584,
        53938,
        43344,
        54615,
        46240,
        46416,
        87381,
        19888,
        9648,
        99699,
        21168,
        43448,
        26960,
        27296,
        44710,
        43856,
        19296,
        43748,
        42352,
        21104,
        29283,
        55632,
        27479,
        22176,
        39632,
        19925,
        19168,
        42208,
        54484,
        53840,
        54680,
        46400,
        54944,
        103846,
        38320,
        18864,
        43444,
        42160,
        45690,
        27216,
        27968,
        46934,
        11104,
        38320,
        19317,
        18800,
        25776,
        29859,
        59984,
        28056,
        23248,
        11104,
        38629,
        37600,
        51552,
        59732,
        54432,
        55888,
        30034,
        22208,
        43959,
        9680,
        37584,
        51893,
        43344,
        46240,
        111779,
        46416,
        21977,
        19360,
        42416,
        21877,
        21168,
        43344,
        47444,
        27296,
        44368,
        27474,
        19296,
        42726,
        42352,
        21104,
        27237,
        55600,
        23200,
        46755,
        38608,
        19195,
        19168,
        42192,
        118998,
        53840,
        54560,
        56645,
        46752,
        38608,
        21938,
        18864,
        42359,
        42160,
        45648,
        111189,
        27968,
        44448,
        84835,
        37744,
        18936,
        18800,
        25776,
        92326,
        59984,
        27424,
        108228,
        43744,
        37600,
        53987,
        51552,
        54615,
        54432,
        55888,
        23893,
        22176,
        42704,
        21972,
        21200,
        43448,
        43344,
        46240,
        46758,
        44368,
        21920,
        43940,
        42416,
        21168,
        45683,
        26928,
        29495,
        27296,
        44368,
        84821,
        19296,
        42352,
        21732,
        53600,
        59752,
        54560,
        55968,
        92838,
        22224,
        19168,
        43476,
        41680,
        53584,
        62034,
        54560
      ];
      exports.LUNAR_MIN_YEAR = 1391;
      exports.LUNAR_MAX_YEAR = exports.LUNAR_MIN_YEAR + LUNAR_DATA.length - 1;
      exports.LUNAR_BASE_UTC_MS = Date.UTC(1391, 1, 13);
      function assertYear(year) {
        (0, validation_1.assertIntegerInRange)(year, exports.LUNAR_MIN_YEAR, exports.LUNAR_MAX_YEAR, "\uC74C\uB825 \uC5F0\uB3C4(year)");
      }
      function getLeapMonth(year) {
        assertYear(year);
        return LUNAR_DATA[year - exports.LUNAR_MIN_YEAR] & 15;
      }
      function getLeapMonthDays(year) {
        assertYear(year);
        const data = LUNAR_DATA[year - exports.LUNAR_MIN_YEAR];
        if ((data & 15) === 0)
          return 0;
        return data & 65536 ? 30 : 29;
      }
      function getLunarMonthDays(year, month) {
        assertYear(year);
        (0, validation_1.assertIntegerInRange)(month, 1, 12, "\uC74C\uB825 \uC6D4(month)");
        return LUNAR_DATA[year - exports.LUNAR_MIN_YEAR] & 65536 >> month ? 30 : 29;
      }
      function getLunarYearDays(year) {
        assertYear(year);
        let sum = 348;
        for (let i = 32768; i > 8; i >>= 1) {
          sum += LUNAR_DATA[year - exports.LUNAR_MIN_YEAR] & i ? 1 : 0;
        }
        return sum + getLeapMonthDays(year);
      }
    }
  });

  // node_modules/manseryeok/dist/calendar/convert.js
  var require_convert = __commonJS({
    "node_modules/manseryeok/dist/calendar/convert.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.isValidSolarDate = isValidSolarDate;
      exports.lunarToSolar = lunarToSolar3;
      exports.solarToLunar = solarToLunar3;
      var lunar_data_1 = require_lunar_data();
      var validation_1 = require_validation();
      var MS_PER_DAY = 864e5;
      function isValidSolarDate(year, month, day) {
        if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
          return false;
        }
        if (month < 1 || month > 12 || day < 1 || day > 31) {
          return false;
        }
        const d = new Date(Date.UTC(year, month - 1, day));
        return d.getUTCFullYear() === year && d.getUTCMonth() === month - 1 && d.getUTCDate() === day;
      }
      function lunarToSolar3(year, month, day, isLeapMonth) {
        (0, validation_1.assertIntegerInRange)(year, lunar_data_1.LUNAR_MIN_YEAR, lunar_data_1.LUNAR_MAX_YEAR, "\uC74C\uB825 \uC5F0\uB3C4(year)");
        (0, validation_1.assertIntegerInRange)(month, 1, 12, "\uC74C\uB825 \uC6D4(month)");
        (0, validation_1.assertBoolean)(isLeapMonth, "\uC724\uB2EC \uC5EC\uBD80(isLeapMonth)");
        const leapMonth = (0, lunar_data_1.getLeapMonth)(year);
        if (isLeapMonth && leapMonth !== month) {
          throw new RangeError(`${year}\uB144\uC5D0\uB294 \uC724${month}\uC6D4\uC774 \uC874\uC7AC\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.`);
        }
        const maxDay = isLeapMonth && leapMonth === month ? (0, lunar_data_1.getLeapMonthDays)(year) : (0, lunar_data_1.getLunarMonthDays)(year, month);
        (0, validation_1.assertIntegerInRange)(day, 1, maxDay, `${year}\uB144 ${isLeapMonth ? "\uC724" : ""}${month}\uC6D4 \uC77C\uC790(day)`);
        let offset = 0;
        for (let y = lunar_data_1.LUNAR_MIN_YEAR; y < year; y++) {
          offset += (0, lunar_data_1.getLunarYearDays)(y);
        }
        for (let m = 1; m < month; m++) {
          offset += (0, lunar_data_1.getLunarMonthDays)(year, m);
          if (leapMonth > 0 && m === leapMonth) {
            offset += (0, lunar_data_1.getLeapMonthDays)(year);
          }
        }
        if (isLeapMonth && leapMonth === month) {
          offset += (0, lunar_data_1.getLunarMonthDays)(year, month);
        }
        offset += day - 1;
        const solar = new Date(lunar_data_1.LUNAR_BASE_UTC_MS + offset * MS_PER_DAY);
        return {
          year: solar.getUTCFullYear(),
          month: solar.getUTCMonth() + 1,
          day: solar.getUTCDate()
        };
      }
      function solarToLunar3(year, month, day) {
        if (!isValidSolarDate(year, month, day)) {
          throw new RangeError(`\uC720\uD6A8\uD558\uC9C0 \uC54A\uC740 \uC591\uB825 \uB0A0\uC9DC\uC785\uB2C8\uB2E4: ${year}-${month}-${day}`);
        }
        const targetUTC = Date.UTC(year, month - 1, day);
        let offset = Math.floor((targetUTC - lunar_data_1.LUNAR_BASE_UTC_MS) / MS_PER_DAY);
        if (offset < 0) {
          const base = new Date(lunar_data_1.LUNAR_BASE_UTC_MS);
          const baseStr = `${base.getUTCFullYear()}-${String(base.getUTCMonth() + 1).padStart(2, "0")}-${String(base.getUTCDate()).padStart(2, "0")}`;
          throw new RangeError(`\uC74C\uB825 \uBCC0\uD658 \uC9C0\uC6D0 \uBC94\uC704(\uC591\uB825 ${baseStr}) \uC774\uC804 \uB0A0\uC9DC\uC785\uB2C8\uB2E4: ${year}-${month}-${day}`);
        }
        let lunarYear = lunar_data_1.LUNAR_MIN_YEAR;
        for (; lunarYear <= lunar_data_1.LUNAR_MAX_YEAR; lunarYear++) {
          const yearDays = (0, lunar_data_1.getLunarYearDays)(lunarYear);
          if (offset < yearDays)
            break;
          offset -= yearDays;
        }
        if (lunarYear > lunar_data_1.LUNAR_MAX_YEAR) {
          throw new RangeError(`\uC74C\uB825 \uBCC0\uD658 \uC9C0\uC6D0 \uBC94\uC704(${lunar_data_1.LUNAR_MAX_YEAR}\uB144)\uB97C \uBC97\uC5B4\uB0AC\uC2B5\uB2C8\uB2E4: ${year}-${month}-${day}`);
        }
        const leapMonth = (0, lunar_data_1.getLeapMonth)(lunarYear);
        let lunarMonth = 1;
        let isLeapMonth = false;
        for (let m = 1; m <= 12; m++) {
          const monthDays = (0, lunar_data_1.getLunarMonthDays)(lunarYear, m);
          if (offset < monthDays) {
            lunarMonth = m;
            isLeapMonth = false;
            break;
          }
          offset -= monthDays;
          if (leapMonth > 0 && m === leapMonth) {
            const leapDays = (0, lunar_data_1.getLeapMonthDays)(lunarYear);
            if (offset < leapDays) {
              lunarMonth = m;
              isLeapMonth = true;
              break;
            }
            offset -= leapDays;
          }
        }
        return {
          year: lunarYear,
          month: lunarMonth,
          day: offset + 1,
          isLeapMonth
        };
      }
    }
  });

  // node_modules/manseryeok/dist/astro/solar-terms-data.js
  var require_solar_terms_data = __commonJS({
    "node_modules/manseryeok/dist/astro/solar-terms-data.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.SOLAR_TERM_DATA_MAX_YEAR = exports.SOLAR_TERM_DATA_MIN_YEAR = void 0;
      exports.solarTermCorrectionMinutes = solarTermCorrectionMinutes;
      exports.SOLAR_TERM_DATA_MIN_YEAR = 1800;
      exports.SOLAR_TERM_DATA_MAX_YEAR = 2300;
      var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      var OFFSET = 31;
      var PACKED = [
        "fjejeiehegeeececgdjgmhmhlgkekflgninjmhjgffdededgeggihlkomrmrlpjlfiefdfehfjhkikijighehdhchchdiejfjflgmglgjghghihkimhlfibe",
        "ZdYeafdjflgmjnlnnnnmmiieedcdffihlhlfjdicieigjgjgifieifihiihiehcgcjelhnhmgjcgZdYcYcaeefhhkimkokokoilhkfididjfkhkikiiihggh",
        "gijkkmmolokoimhmhmilhlhlhmjnkokmiigdebfchemipkpkpjoininingkghgghhkhlilhkgiehdiflhnjpjokmkljkkkkjjkjkklllnkmhlfjcgafaebgd",
        "iflhminilijhghdgchchcgbfaeafafafZfbgehhjkklikgidfcdbdbgciejfkglhkhkhhefbbZbaceghikjmhmglhmhmimhlgkeibfaeZcabaacafdkhokrm",
        "qknhkdgaeYdZecffhiijikiljkijhifheidjelgmhmjljlilimlompnomkjfgbfZfagcidjfliplsnsormmhgecebgdigkgkfjeiekfkgmgkgjgihijjljlj",
        "jiihhhkjnlqlqjnhkehcfcfdgehfkimmpqpsorlpilfjdiciejfkfkejeiehghihkhkhkgjfjfieiejdidjekhmknnmmkjhecbbbbcdgfiflgnjplrmpknij",
        "dgbebgchfgfeebfbgciflgmhmglfjeidhdgbebccbfejimjmikfgbdYcWbWdYecheihkjklmllkkjjhghehdidididhcgchdjgljolqmpmmkhifiejejekek",
        "gminjpingkdgbcacddhhlinknkmkmknjnhlgkejeifhgihighfgfhgjklnmqlpkoimgkfjejfkglhokolollkiiehbfafagcielhnjpjoinhlhihhhghefdd",
        "bcbcbdcgchdkfmiolplnkkggddadaedhiiljnjnjojnilfhbfZeZebifljmllljmjmjojnjmhkehbeZdYeZeaecggikmooqppnmjiffbdYcZfciflhlilili",
        "lhjgjegeffegejgmiojojoiniokplqlpikffcbaacbgdifkhljnlpmqkohkcgZbYbbefgiiiigggfgghfieidididiekglilhkgjgkhljmmllhjdhaeZeZfb",
        "gdjfmiokqmrnolkjghdgcfcfeifjgjgidichchdifhghghggfgfhghgghfhejflhninhkegadYcYdagdjijkkmkolqlpjngkdhbgcidkfjeidfddeehgkili",
        "likgjfjeidhbhbfbfdhhkjlkliiffccbbcbfchekgmininjninimhmglhkhiigigjfjeididjflipmsmsmqjmhjiiiikikikjkjkkljlgkdibgbgdiglknmo",
        "kmjlikikjikhkgkflflglfkfkfjdjejhmjolnnlnjmgkgkfjekgkhlhmglgkehdfdcdcccefghijlklilgkejdhdidhegdebdZdZcadbdccfdhflhninhldh",
        "beYdYfahejgjhhhgjgjfiehbeaebfdiekhmhlfjfhgiijkkjjihfedbcZbXcYdZfbiflinlqmpknhjegcdccediekfkfkfkfkflglglglgkgjijlkmjlhkgj",
        "hkjomqmqlngjcfadaddffiijjkkmnoooomnhjdhbgciejgkfjdhchdhfjijjikhkglhlhmgkfkejekgmjplplnkjifgcfcecfdhgkimjplrlqkojkhhffdfd",
        "fegehegeeedgdielgmimhlgkeidhcgbgcfdfggkinkojmfibeYcWcYeahdkflhlkmnnolnkjghefegdgdgbfZdYdafdihlkmkmikgheedccZcYcYeahekglh",
        "mgleibeYcXbacddhfkglhlhlinimhmhmgkdidfcedeeefdeeggiknoqoqmoildhcgcgeigjhkhlilikijgfebeZeagdjgnhninhmhmhmhmikhiigheiehdhe",
        "heiejgliolqmrlpkmijhgffgghiikllmlnjmgkeichbebfbgdiflimimjljhjgjglflfjdgaeYdYdZfbgdifjjlmnpnolmghcdZcZebhflgmgmhlikikiigg",
        "eecddefhiililhlgkgminjoknikdgadYbYaaZdbhekhnkqmrlpkngjcfZeZebffhijkikikhjhkjlilikgkekfkhlimjljkikjmkomomlkfgZdXcXeahdjgl",
        "hnjolplpkmihfccZdbgdiekfjeididjekflfkfighhgigighfhgigiiljokojngkdfbdZcZdbfejhmknmnolojmhkehbgbgafbhchchcfcfdeffigkhmhkfi",
        "dgcfbgchchdiejilkllkkhgdbZaZabddhgkhniniokolnjmhjehdhdgegfffbeaeagckgmjpkpingkeicgbecdddfeifkhlhlhjfidgafZfahejgkjlkkkjj",
        "jjkjklkljlikfkejeieieheidigljpmqnpnlkhjeidjekgkfkfkejekejdhdfcdeehhljnkokmikgifiejekfkgjfhghfhffefeeeffhjimjninimfjeidhd",
        "iejgmhlhjggfeebeafafagbhdiekglgkdicgbeceffhegdeabYaYbZcaeafbidjgljmkliifebcZcbeeghfieichbidididhcgbgchdifkhihfgdfchdjgmh",
        "mhkehaeYcWbWcYdceggjjllnmnllijfhcfafbhdjfkgififheigkilklllkikhlhlhmhmglgkgmjplqlpjkgecacZebhejglhninjplqkoilfgcedeefhghg",
        "gffefehgjhlininhmgkgjfififheigkimmmolnhleibeZdYdZgcjgmiokplplmljkhiehcgbfbebebfaeZeagcihkkllkkigfccbbbbdcecgdjfmjojnikfg",
        "adYbYcZedhghjhliniojojnhkeidhbfaeYdYbYZZadchglknlokmhjehaeYcXcYcaeehgihjijhifgedcacZdahdjflflgkgkglhmjnjmjjhfebeaeafagbh",
        "djfmkqmsmrknhhddccddgeififififigjeichbgbfdhfjikjkijgihihikjmimhlfjdicgbgbgbhdjfljomponplnilficgbgdjfkhmhmgkfiehfffffefef",
        "eggihjhjgjeiejekglikhieeabXaXbacddgfigmiplqlpjmfibfZdZfcjfkhihfifjfkgkfkfididhdidjfkeiegefghijlkljigecbYZWaVbYfbiflinkom",
        "plojlhieecccbfcjelfkfjejdjekglhmhlgjghhgjhkhlhkgkgmjnlpknhkbfYbXaZdeghjkllllmmlljkghcgaeZfagdheiehdhcheigjiijhkfkfjejejd",
        "ieiekfmhojnjmihgdeacYbZcafejimkojojnimgjehefcdccbdbdceddecebgcielhmilhjegaeaeaecgeghgihminimhkdgZeYcYeahelhnkmklllmknklj",
        "khifhegdgbgafaeafdhgkjnlomnlmiifedceafbhdjekglglgkglfjeidgdgggjinknjoimgkglhmjpjojnhkegeffegfgfgfhiklnnrnqlohkdhcgdhgkhk",
        "hjgiehfhfffdgdhciejflhmhlgkeicidifkijjijgiehcgbfbgdheiglhnjokpknjjiggeeeeefgiiihiegcfagbgcgcgdhdgdheieifhfeecfchekglfjcf",
        "YcWbWcYeafdgfgiilkolojlghcdZdafcidjejdgcedffghihihhhghghfieidhcgafchfkimimhkehbdZaYZbZebiekgmhojnjoinhlejdhdgfghgjhjfieh",
        "ehfkjnlpmpkpimilhkikjjiihjjlknmnmklfhbfZeagdjgminjojojojmkkjhhfheidjeididichchdjfminknlmlkkijghfhehfihljnkojpimgjfhdebdc",
        "edhgjilklljmimhlgkfjeicgaeYdYdYdZdadcegglkplpjngjcfZeZeZfahcifihjklljkhhddbbabbeciekflfkgkhlkmjmjmhkfidfccbZbXbXdZgdkhok",
        "rlqlpildgbcYaaadcgeifjfkfkgkglfjdichcheihjjjkijhihijlmonplnhjcgZeZebgdheigljomqpronmiidgaeagcjekfkejejejekfighgfhfigkhlh",
        "lhjgjgkglhojpkojkhhfecccddefhijmmonrnsmqknhkdhcgchdkglikhjhhheiekfkfkejdidiejfjekejehfiijmkmikfgbcYaYbZeciekgmjomqoqoolk",
        "ggddbddfhgjgkeididjfkglhlglgjfieifggggeheiekgmiojnhlehaeXbWbYccfhilknkmkmjlikhifhcgbhchejgkgjghfhfihkjnmnnkmhkfkfkflhmgl",
        "gmhninjnhkfgcbbYbYfcjglinjnjnjnhmgkfidfdeeeffgfgffegfgfihkhminhmhlfifhdgeheigkillmlklhkeicfZeYdZeaielhnjnjmjjihifiehdgbf",
        "ZcZdYdZeZfZfbhfjjlmnmkjhfecbbaccfdifkgmhminjmhjfgceaebfehikljmiminhnjojoinimfkdhaeZdabccedigkjolqnqmpkmfibfZfbgeiijijjii",
        "ihiijijjhigjfkgniojnjmikgkhliolqnomkjfgcgbhdjekglgmipkqlrlpjkgfededhfjgjgiegdgchchdididifihjikjkjjhighgghhliminglfichbfa",
        "fbgciekhmjnmmnknjlfjdhcgbhdjflfkeicgbfdfffhgjhighfhfhfiehdgagbhejhliliiefbbZbZcceffigkgmiokpkoingjdhdidifjgifffcfbfcifkh",
        "mjnjmimglfjdhdfdeedfgihjjljjiiffbeZeZgbjfliljmjlimimjlkljkjikglglglfkeididjgnjpmsornomklililhlhlhlhnjnkpjnhkfhcfdfghjjll",
        "mllllklkmjlhlglglgkgjfiehdhdiejgkjmnmpmqlpjohkejdjdjfmhnioknkkjijghegcfbfchfjhmjmimglgkhkikijihfecbabZabbcaebhdliolqlpkl",
        "fhadYcYcaedggfifkhlhmhleidhbgagbiekgkhjihjhkjmknknkliidfadXbWbXcafdiillonqoommjigcdZdYfbiekflgkfkflgmhlilhjhghfjgmininhm",
        "glgnjpmrmrkmggdcbbccffigjjllonqosnpjmeibeaecgeigigififighihjgkgkflfkfkfkfkfkfkflhnlonnnkmgjcfZeZeagdkgmjqlrmrnroomkjgfee",
        "deegfhgjfiehcidjglimjmikfidhdhegfggehekhokqkqjmfhaeXcXeZgdihkkkmmpmqnqloikfidhdiejdjeidgdgfhijlmnnmmllkiiehbgagbgdhekhli",
        "mimgkfgcdaaaZdbhflhnjnjnjninininhlgjghgfhfifjeiehfjhlkpmrmrkoikfifhghhiikjkjllkljkhidgZeZfcifkhnkokojmimikjiigifjeidichc",
        "hchdiekglinkomnmlmjkgiegdgeihlknkojnhmgifhdfcdcdcfeiiklmmklhkfkekflgkehbeZdYdYdaecfefhgliolqlpilfhbfaeagcjfliljkkjkikijh",
        "iffegfhgkhmiojoimililjmknlnklhiffebdafbhdkgmhnjqlrmqkpilfidfefhgkinjmhlfjfkgkhminimimimkmnnonnlljjijknmpnpkmgjcgbgcgfihk",
        "iljmkolomnmjkficgchdjflglfjeichcheifighigkhkgkgkgjfjfidjekhmimilhhfedccbbcdfgjkknlokojoinhkfidgcfcgdiehegdecbebhekfmgmhk",
        "fjdhchbhcgcfcffhjjmjnilfhcdZcZdagciekglilkmlmmmlkijhhghhghehdgafZeagdjhmkplqlojlhifeecebgchdjekflhlglfkdhbfaecffhkjmkljk",
        "hjhkimknjojnglfjfhfhfhfhfhgjjmnqrqsnpjnglejejfkglglglililikhggdfcheiglininimhmhmgmhmiljlkjjhifgdfdfdffhglinkrlrmqlnjkghe",
        "gdgeigkjkkjlhkfkfkejdichchcjekgkgkghffgfiglglgjdfZbWaWaWbXdZecgfjkmnmnlkhgdcbbacbfdidjdidieifjgjfifhehehfggfieidididiflh",
        "ojoimgjcfYbXZYZbbfdiglinkomqmojleibfaebgehhiihhgffghijlkmkmilglglglhlhkgkgkhnkpnqnnlhhbeYdYeagdkflhnjpkqlqkmiifeececgdgd",
        "gdgdfdgdiekflglhkijhiggffefegfgiilkokpkohkehaeXbXcZgdjhlknmmnmnloimfjcgbfZeagbgbgagbfcfgikknkmjkfgdebeaeafagciekhmknlmji",
        "feaaYaZbddhfkhminjpkqlpknilfjdhdgcecdcbdbfbhdjgnjokojngjdgZdYcZbcdgfhgjhihihiggdfadYdZfbigkimjlhjgjgjhjijihidhbfafagbhbg",
        "bidkgnjplpmnjhgdfcebgcifkgkfkfkfjdibfacabbcefghjjjijiihifieiejejdhdfbeaeaeaecgfihjkkmjojnhlficgZeZgcjflhmhkghfffdfcebeae",
        "afbgejgkgkeidhcfeghhihfecaZYXYYZbaebgdielinkojnhjdfZdZdaeeghgjfididjdjejejeidjdjekgkhiihigheigjhlilikgicfZcWcXdaffhhkjkk",
        "llmklkkiggcfbgciekglhkfjdidiekhljmjkkijhlhlhmhlfkekglhnioimghddbabaddhfihkjlkmjnimfkdhbfadbededfdececdbcccfdhdjejeidicgb",
        "fbfbhchdifjijjhjegbeYbWaWbYfbiflglglhkhihhgefcdbbababacacZcXcYeagejhlikgidebcZcZbbbdbfbhekgmglficfZdWbXdZfdhghigjhkhlhlh",
        "lgkgjeidhafZdYbYaZbccefijllmmmkkfgbeYcXdZfbfcgdgdhdgdheheedcdbfcielglfkdididjflhmjnijgffdebebfbfbfchfkiplqlpjmgieeddeeef",
        "gffgfffegegchbhbhchdifjfjfjeidgcgegggjhlhlficfZdXdXdYfahdjgljmmmmkmijegbdbdcfdhdhcgafZebededfddcdbcbdcddcdZbXcXdZhdjeieg",
        "acWZUXTYVZYaZZdcgekgmhmgjcfZcXbWcXdZdacaabacaecfegehfhehdgbgbgafadbcbfehgjhjghedbYYUXTZWdZgcjekfkglglgkficebbcaecgdhdhbf",
        "aeagdigmhmhmhjfhfggghfhfgeggiiljmikehadXaVZXcbfehgjhkikjkjhiegaeZdYeYeZdZdYeZeZeagehghigjgidgbeZdYdZebhdjflhmhkghedbaZWX",
        "WXYbcegjhlhlglglgjfideacZbXZWZXaYaZZaZebhelhmhmfiaeYcVbVbXdaedfghjilikgidfZbWaWaXeahdifjhjijjjijiihhgfeccZbXbWaWcXdZfdig",
        "ljokojlfgbaYWYVaXdagbhcgbgbgcgagZdYbYaZaddgfifiegdfdgfjglgkeiaeYbXZYaZbbccedghkllmjlfibeYbXbXcZebgcgbfafbdbcbabYdYeZeagc",
        "hbhbhbgbfbgchegfgfddaaXYWYXZZccfdielhminikhhddabYaYbbedffefbeZdZfafbfaeZdYdZeafbfbdaaaZdbgejeicfZbUXSWSYUaXcZecefgiikjjh",
        "gddaaZaZbZfbgbfaeZdZdbecgdgehehffedecfbgafZfZfbhdjejdibfYbWYWXYZdchekfkfjeifieidgaeZeaebeefgffddbbacceeigjhlgkeidieieiei",
        "eheheifighfdcZbVZVaWdZgchdjeieichbfacaZaYbYbYbYbXbXbYbXcXdZfafcgdfddccbaZaZaabccedgcgbgaeZcXZUYTYTZXcagdhfgfdebfafafZeYc",
        "WbVZUZTZUZUYUXWYbbgfjgjefbcYaWZVZVbWdYeaebfdfefdeabYZYaaacbechcichbhchdiejfjeidgacYYYVYVaVbWdZfbjelhmhlfibeXaWYXabbecebd",
        "acadbecgcfafaeZfcgehfhdfcebecffijikgidgZdXbWbXcXdZfbhflhmjmjjhefacXbYcZeaeafZdYdYeYeadbddcdddcdcdcdbcbdadafcidkfjehdeZaW",
        "YVYVZYcbeefhgkhmhmfibfZbVaVaXdZeZcYaXZYYbZebfbfadZcYcXcYcWbVZUZXbbefggecaZWVTTSTSWUZVbXdZgdieifidfbcYaXZXZZZbYbWbVbVbXdZ",
        "gbididhcgbdZaZZZYaYbZcZecgdgdgaeXaUXSXTYXbceffffefegfffefceZeYdYeZeaeZdYdXcYechfjikihhdgbfafZeafafbhciejeidgacYYXWYWZYcb",
        "fdheiehehchbfaeZcZcZaYZXYWYWYXZaacbfdiekejcgaeXbVZVaXcZfcgeggegcgbeXbVZSYTZUcYebhchcgcedefdfcebbYYVWUVTWTXTZVaXdbgfjilhj",
        "eeZaWXTVVVYXbYeagbhchchbfZdXbVbVbXbadddgdgchdidiejgkfjcfXbUXSWSVVXZZcbeehhiijhiefZaTXRXSYWbadadZcZbZdadbdcbbZbXcYeZfbgbf",
        "aeZfafciejfgdbZWXTWTYUaWbYdbgdjflgkeibdYZWXXXYYaabaaaaZaYbXbXcXcYcYcZcZcZdZdYdZcaccdfdhdhcfYbVYSXSXUbXeahdifihiigiegbdYa",
        "VZWaYcaeZdYcXbWaYcbdcdccbbaaZZZaaZaXaVbXdagchdgadXZTXRWTXWZZbdbfchdididicgaeYcXcYcYdacaaaYZXaXbZdcgehfjehcfZeYdYbZcacbdb",
        "dbdcdbcbZYWYTZUbYechdjdhbfafafafcecdcbdbfbgbfafYdXcXdZgciekfjegdedcdcdcdcecececeaeYdWbUYUXUYXaZdcfegdfcecbbYbXcWcWcXbWaU",
        "ZUZUaUZVbXbacccfcfbeZcWZUYUZVbYeZgafadZcaaZYXVWUVUWWZZcbeceZdXcXbXcZcabXZUXSURTRTTUVTXUaWeahdjeicfXbUYSWSXUZYaaacZdaeaea",
        "eZcYbXbXbXdYeaebecdcccddefgghgeeabVXSWRXTZWbYdagchfkgkfhddaYYUYUaXeZeZdYdXcXdYeafbfcebccbecfcgbeadadagdiflfkdgZbXYWWWXXY",
        "ZabddfghihjficgYcWaWZWaWbXbXbWaWZXZZacafbfbfaeYdXcWbWbWbWcYebfegfffbcXYTURUTWVaYdZgbhcieififfccZZWYXZYZZYYVXTWSYVcYfbgcg",
        "aeYcVaUYUXTVTTVUZYdagbgbeXaTXRWQWRYUZWaZaccedfefefcdacZcYbWaUaUYTWUXVYWbafdhfighfdcZaVYTZUaVbXcYdZeZfaeZcXZVWVUYWbYebfbf",
        "aeZeafbgbhbgbeZbZaZZaZZXYYZYbcfejglhleicfZcYcYbYcaebecfdedccZbWaUZUZUaXdZfagbgafaeadbcbbcacYbVZUXSXUYVaWcXebhdhfiggfcbZX",
        "WVVWXYZdbfbfafZeZdYcXaVXTXUYWbZebedccZdZeZfagbfYcUYRVPTPVQVTXWYabeeigjghdeZaUWSVSXTaWdZdbecdcdccccbbaaZZZYbYdZeZfbeafaea",
        "gchcgbfZaVVSRSQUSYVcYfagchdidjchadWYSVTUWXaZdacZaXaXZYcYdZdXdXcWbYbacbdbcZbZcceffgefacWYSWQVRXTZXcZfbhdieiefcaaWYTXSXTYU",
        "ZWaWaVZUaVaVbXaabbabYaYZXYXZXZYbYcYfahcgbfabXXUURTRVTYYccdfdgdidichbfYcVZTYTYUZVaVZWXWVYXbYebgbfZdXaWZUYTZTYUYVZZbcdfeec",
        "bYYVUTUSVTYVcYeZfagbgdfdfcebdacabZZZXaVaUaVZUaWcYfbiejejcfabXXXWYWaYbYcYcYcYcYcXbWZUZUYWaacdfffddbbbbabcbeaeZdYdXcXbXbXa",
        "WaVaWcZfeggggdgaeXbWcXcXdZfafafYdXcWYVWWVWUYVaXbZdaeadZcWbVaVaWbXaYZXXVVTUTUUWWXYYaYeafbgcgadYaUXTXTYVbYcZbZZZWZVZVaVZUY",
        "SYTYUaXcYdXbWYVWXXZYcacZZVXSTRSPTPVRXSYVaYdceegeebbYYVVVVVVYWbXdXcWaWaXcXcYdZeZdadadcbdaeZdYcXcXeagcidhbeXaTWSUTVXXaacad",
        "bedfegfgceZbVZUZWbZcacaaXZWYWaZcdefdgcgbfZfafaeZdXcXcZgcheheecaaVYTXSXUZWbYdagbgcichbeabYYYYYXYWXWWVWUWUWUYUaXdafbfbdYaX",
        "YUXUWUYVYXZaaebgbgadXbTWQVQWRYVbXdadbcdcecfbeZcXaVXTXTWSWQVPUPTRVWZacededbaYXVVUTURURWRYUaXdaebdZbWZTWSURUUVXVaXdXdYeZeZ",
        "fafafZeZcWaVWTUUTUSWTXVZYdcgeificfYaTXRVRVVXXYYZYZYZYZZZZXYUYTYTZWbYdZeZdYcYbYdZecedccZbXaUZUZTZTaVaXeahdjfkfhdcbZZWYVYW",
        "ZYbZdadZcXbWbVaUYUXWXXYXaYbZbabaaaYaXcYeYeYcVZTWQVQVRWUZWbZdddgeieicfYbUXRWSXUbXdYdYcXaYaaZaZZWXWWUWVYWaYbXbVaUZVaYdbebc",
        "YYTUPROQQQRRVUZWcZgciejehaeXaTXRVSWUXXYZXbWaWbWaWcXcYdYcWbWbVaXZYZZZZZZZbcddfddaaVWQTNSOURYWbZcbdbecfbebcYXWSURWSYUaWbWa",
        "VZUZVaWcYeadabaZaYaWaXbXaWbYcafbhbgadXZTUSSRSSTVWYZacdeedfbeZcWaUXSWSWRWSWSXSWTWUWWXZYbZeZeXcVZTXRWSXTYUaXcZdadccdZaWWST",
        "PROSRXVbYfafafbfbecdabYYWWUUTUTUVTVRVRWSYVbYebgbfZbWYTWRVSUTUWUYWbYeYeZdXcVZTXSXRXTZWbabcbdbdacadacbdbeacXaUYSXSWTWVXWYX",
        "ZZdbfegeedZZUXSWSYVbXcXbWaVZUZUZVYVXVVXVZXdYeaeYcWaUZUaWcXdZdYaYXXWXVXVXWXWYXaadbfchbfZcWZVXVXVYXaXaXZWXVVVTVRWRWRXSYTZV",
        "bWbWbWaUYTXUVVWYXbWZUXSVQTPUQVRXTZUbWcYcbccbaYXVTTSSUVXWaWZUYSXRXSXTYUXVXUXTYUYWYWXXTVRVQXTaWcXbVZSVOSNRNSPTSVVVYXaYdZdZ",
        "dZbWZUYSXSYTZVZWYWXVVVVWWXZaacccbdZcXbWbWbWaVZVZXbZdaeadYZVUSQSQWSZWcYdYeYeZeZfZdYcWYVWWXYXaXbXZVYTWVYWbYeafbfadZbZaYZYZ",
        "YZXZYabcdceacWaUXRWRVRWT"
      ].join("");
      function solarTermCorrectionMinutes(year, index) {
        if (year < exports.SOLAR_TERM_DATA_MIN_YEAR || year > exports.SOLAR_TERM_DATA_MAX_YEAR)
          return 0;
        return ALPHABET.indexOf(PACKED[(year - exports.SOLAR_TERM_DATA_MIN_YEAR) * 24 + index]) - OFFSET;
      }
    }
  });

  // node_modules/manseryeok/dist/astro/sun-longitude.js
  var require_sun_longitude = __commonJS({
    "node_modules/manseryeok/dist/astro/sun-longitude.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.apparentSolarLongitude = apparentSolarLongitude;
      exports.equationOfTimeMinutes = equationOfTimeMinutes2;
      exports.solveSolarLongitudeInstant = solveSolarLongitudeInstant;
      var DEG2RAD = Math.PI / 180;
      var RAD2DEG = 180 / Math.PI;
      function julianDayFromMs(ms) {
        return ms / 864e5 + 24405875e-1;
      }
      function normalizeDegrees(deg) {
        const d = deg % 360;
        return d < 0 ? d + 360 : d;
      }
      function solarElements(jd) {
        const T = (jd - 2451545) / 36525;
        const L0 = normalizeDegrees(280.46646 + 36000.76983 * T + 3032e-7 * T * T);
        const M = 357.52911 + 35999.05029 * T - 1537e-7 * T * T;
        const e = 0.016708634 - 42037e-9 * T - 1267e-10 * T * T;
        const Mrad = M * DEG2RAD;
        const C = (1.914602 - 4817e-6 * T - 14e-6 * T * T) * Math.sin(Mrad) + (0.019993 - 101e-6 * T) * Math.sin(2 * Mrad) + 289e-6 * Math.sin(3 * Mrad);
        const epsilon0 = 23 + 26 / 60 + 21.448 / 3600 - 46.815 / 3600 * T - 59e-5 / 3600 * T * T + 1813e-6 / 3600 * T * T * T;
        return { L0, M, e, C, epsilon: epsilon0, T };
      }
      function apparentSolarLongitude(ms) {
        const jd = julianDayFromMs(ms);
        const { L0, C, T } = solarElements(jd);
        const trueLong = L0 + C;
        const omega = 125.04 - 1934.136 * T;
        const apparent = trueLong - 569e-5 - 478e-5 * Math.sin(omega * DEG2RAD);
        return normalizeDegrees(apparent);
      }
      function equationOfTimeMinutes2(ms) {
        const jd = julianDayFromMs(ms);
        const { L0, M, e, epsilon } = solarElements(jd);
        const epsRad = epsilon * DEG2RAD;
        const y = Math.tan(epsRad / 2) ** 2;
        const L0rad = L0 * DEG2RAD;
        const Mrad = M * DEG2RAD;
        const E = y * Math.sin(2 * L0rad) - 2 * e * Math.sin(Mrad) + 4 * e * y * Math.sin(Mrad) * Math.cos(2 * L0rad) - 0.5 * y * y * Math.sin(4 * L0rad) - 1.25 * e * e * Math.sin(2 * Mrad);
        return E * RAD2DEG * 4;
      }
      function solveSolarLongitudeInstant(targetLongitude, guessMs) {
        let ms = guessMs;
        const degPerDay = 360 / 365.2422;
        for (let i = 0; i < 8; i++) {
          const current = apparentSolarLongitude(ms);
          let diff = (current - targetLongitude + 540) % 360 - 180;
          if (Math.abs(diff) < 1e-7)
            break;
          ms -= diff / degPerDay * 864e5;
        }
        return ms;
      }
    }
  });

  // node_modules/manseryeok/dist/time/korea-timezone.js
  var require_korea_timezone = __commonJS({
    "node_modules/manseryeok/dist/time/korea-timezone.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.koreaCivilOffsetMin = koreaCivilOffsetMin;
      var STANDARD_EPOCHS = [
        { year: 1908, month: 4, day: 1, offsetMin: 510 },
        { year: 1912, month: 1, day: 1, offsetMin: 540 },
        { year: 1954, month: 3, day: 21, offsetMin: 510 },
        { year: 1961, month: 8, day: 10, offsetMin: 540 }
      ];
      var DEFAULT_OFFSET_MIN = 540;
      var DST_INTERVALS = [
        { start: { y: 1948, mo: 6, d: 1, h: 0 }, end: { y: 1948, mo: 9, d: 13, h: 0 } },
        { start: { y: 1949, mo: 4, d: 3, h: 0 }, end: { y: 1949, mo: 9, d: 11, h: 0 } },
        { start: { y: 1950, mo: 4, d: 1, h: 0 }, end: { y: 1950, mo: 9, d: 10, h: 0 } },
        { start: { y: 1951, mo: 5, d: 6, h: 0 }, end: { y: 1951, mo: 9, d: 9, h: 0 } },
        { start: { y: 1955, mo: 5, d: 5, h: 0 }, end: { y: 1955, mo: 9, d: 9, h: 0 } },
        { start: { y: 1956, mo: 5, d: 20, h: 0 }, end: { y: 1956, mo: 9, d: 30, h: 0 } },
        { start: { y: 1957, mo: 5, d: 5, h: 0 }, end: { y: 1957, mo: 9, d: 22, h: 0 } },
        { start: { y: 1958, mo: 5, d: 4, h: 0 }, end: { y: 1958, mo: 9, d: 21, h: 0 } },
        { start: { y: 1959, mo: 5, d: 3, h: 0 }, end: { y: 1959, mo: 9, d: 20, h: 0 } },
        { start: { y: 1960, mo: 5, d: 1, h: 0 }, end: { y: 1960, mo: 9, d: 18, h: 0 } },
        { start: { y: 1987, mo: 5, d: 10, h: 2 }, end: { y: 1987, mo: 10, d: 11, h: 3 } },
        { start: { y: 1988, mo: 5, d: 8, h: 2 }, end: { y: 1988, mo: 10, d: 9, h: 3 } }
      ];
      function key(y, mo, d, h) {
        return ((y * 12 + (mo - 1)) * 31 + (d - 1)) * 24 + h;
      }
      function standardOffsetMin(y, mo, d) {
        const k = key(y, mo, d, 0);
        let offset = DEFAULT_OFFSET_MIN;
        for (const e of STANDARD_EPOCHS) {
          if (k >= key(e.year, e.month, e.day, 0)) {
            offset = e.offsetMin;
          } else {
            break;
          }
        }
        return offset;
      }
      function isDst(y, mo, d, h) {
        const k = key(y, mo, d, h);
        for (const iv of DST_INTERVALS) {
          if (k >= key(iv.start.y, iv.start.mo, iv.start.d, iv.start.h) && k < key(iv.end.y, iv.end.mo, iv.end.d, iv.end.h)) {
            return true;
          }
        }
        return false;
      }
      function koreaCivilOffsetMin(y, mo, d, h) {
        const base = standardOffsetMin(y, mo, d);
        return base + (isDst(y, mo, d, h) ? 60 : 0);
      }
    }
  });

  // node_modules/manseryeok/dist/time/true-solar-time.js
  var require_true_solar_time = __commonJS({
    "node_modules/manseryeok/dist/time/true-solar-time.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.DEFAULT_LONGITUDE = void 0;
      exports.resolveInstant = resolveInstant;
      var sun_longitude_1 = require_sun_longitude();
      var korea_timezone_1 = require_korea_timezone();
      var MINUTE_MS = 6e4;
      var KST_STANDARD_MERIDIAN = 135;
      var KST_OFFSET_MIN = 540;
      exports.DEFAULT_LONGITUDE = 127.5;
      function resolveInstant(year, month, day, hour, minute, options) {
        const wallMs = Date.UTC(year, month - 1, day, hour, minute, 0);
        if (!options) {
          const instantUTCms2 = wallMs - KST_OFFSET_MIN * MINUTE_MS;
          const apparentMs2 = instantUTCms2 + KST_STANDARD_MERIDIAN * 4 * MINUTE_MS;
          return { instantUTCms: instantUTCms2, apparentMs: apparentMs2 };
        }
        const longitude = options.longitude ?? exports.DEFAULT_LONGITUDE;
        const applyEoT = options.applyEquationOfTime ?? true;
        const applyDst = options.applyHistoricalDst ?? true;
        const civilOffsetMin = applyDst ? (0, korea_timezone_1.koreaCivilOffsetMin)(year, month, day, hour) : KST_OFFSET_MIN;
        const instantUTCms = wallMs - civilOffsetMin * MINUTE_MS;
        const eotMin = applyEoT ? (0, sun_longitude_1.equationOfTimeMinutes)(instantUTCms) : 0;
        const apparentMs = instantUTCms + (longitude * 4 + eotMin) * MINUTE_MS;
        return { instantUTCms, apparentMs };
      }
    }
  });

  // node_modules/manseryeok/dist/ganji.js
  var require_ganji = __commonJS({
    "node_modules/manseryeok/dist/ganji.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.ganjiIndexOf = ganjiIndexOf;
      exports.pillarFromGanji = pillarFromGanji;
      var constants_1 = require_constants();
      function ganjiIndexOf(stemIndex, branchIndex) {
        if ((stemIndex - branchIndex) % 2 !== 0) {
          throw new RangeError(`\uC874\uC7AC\uD558\uC9C0 \uC54A\uB294 \uCC9C\uAC04\xB7\uC9C0\uC9C0 \uC870\uD569\uC785\uB2C8\uB2E4: ${constants_1.HEAVENLY_STEMS[stemIndex]}${constants_1.EARTHLY_BRANCHES[branchIndex]}`);
        }
        return ((6 * stemIndex - 5 * branchIndex) % 60 + 60) % 60;
      }
      function pillarFromGanji(ganjiIndex) {
        return {
          heavenlyStem: constants_1.HEAVENLY_STEMS[ganjiIndex % 10],
          earthlyBranch: constants_1.EARTHLY_BRANCHES[ganjiIndex % 12]
        };
      }
    }
  });

  // node_modules/manseryeok/dist/astro/solar-terms.js
  var require_solar_terms = __commonJS({
    "node_modules/manseryeok/dist/astro/solar-terms.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.SOLAR_TERM_NAMES_HANJA = exports.SOLAR_TERM_NAMES = void 0;
      exports.solarTermInstantMs = solarTermInstantMs;
      exports.getSolarTerm = getSolarTerm2;
      exports.getSolarTermsOfYear = getSolarTermsOfYear;
      exports.sajuYearForInstant = sajuYearForInstant;
      exports.sajuMonthForInstant = sajuMonthForInstant;
      var sun_longitude_1 = require_sun_longitude();
      var validation_1 = require_validation();
      var solar_terms_data_1 = require_solar_terms_data();
      var SOLAR_TERM_MIN_YEAR = 100;
      var SOLAR_TERM_MAX_YEAR = 9999;
      var MS_PER_MINUTE = 6e4;
      var SOLAR_TERM_CACHE = /* @__PURE__ */ new Map();
      function assertSolarTermYear(year) {
        (0, validation_1.assertIntegerInRange)(year, SOLAR_TERM_MIN_YEAR, SOLAR_TERM_MAX_YEAR, "\uC808\uAE30 \uC5F0\uB3C4(year)");
      }
      exports.SOLAR_TERM_NAMES = [
        "\uC18C\uD55C",
        "\uB300\uD55C",
        "\uC785\uCD98",
        "\uC6B0\uC218",
        "\uACBD\uCE69",
        "\uCD98\uBD84",
        "\uCCAD\uBA85",
        "\uACE1\uC6B0",
        "\uC785\uD558",
        "\uC18C\uB9CC",
        "\uB9DD\uC885",
        "\uD558\uC9C0",
        "\uC18C\uC11C",
        "\uB300\uC11C",
        "\uC785\uCD94",
        "\uCC98\uC11C",
        "\uBC31\uB85C",
        "\uCD94\uBD84",
        "\uD55C\uB85C",
        "\uC0C1\uAC15",
        "\uC785\uB3D9",
        "\uC18C\uC124",
        "\uB300\uC124",
        "\uB3D9\uC9C0"
      ];
      exports.SOLAR_TERM_NAMES_HANJA = [
        "\u5C0F\u5BD2",
        "\u5927\u5BD2",
        "\u7ACB\u6625",
        "\u96E8\u6C34",
        "\u9A5A\u87C4",
        "\u6625\u5206",
        "\u6DF8\u660E",
        "\u7A40\u96E8",
        "\u7ACB\u590F",
        "\u5C0F\u6EFF",
        "\u8292\u7A2E",
        "\u590F\u81F3",
        "\u5C0F\u6691",
        "\u5927\u6691",
        "\u7ACB\u79CB",
        "\u8655\u6691",
        "\u767D\u9732",
        "\u79CB\u5206",
        "\u5BD2\u9732",
        "\u971C\u964D",
        "\u7ACB\u51AC",
        "\u5C0F\u96EA",
        "\u5927\u96EA",
        "\u51AC\u81F3"
      ];
      var LICHUN_INDEX = 2;
      function solarTermLongitude(index) {
        (0, validation_1.assertIntegerInRange)(index, 0, 23, "\uC808\uAE30 \uC778\uB371\uC2A4(index)");
        return (285 + 15 * index) % 360;
      }
      function solarTermInstantMs(year, index) {
        assertSolarTermYear(year);
        const target = solarTermLongitude(index);
        const cacheKey = year * 24 + index;
        const cached = SOLAR_TERM_CACHE.get(cacheKey);
        if (cached !== void 0)
          return cached;
        const month = Math.floor(index / 2);
        const guessMs = Date.UTC(year, month, 15, 0, 0, 0);
        const meeusMin = Math.round((0, sun_longitude_1.solveSolarLongitudeInstant)(target, guessMs) / MS_PER_MINUTE);
        const instantMs = (meeusMin + (0, solar_terms_data_1.solarTermCorrectionMinutes)(year, index)) * MS_PER_MINUTE;
        SOLAR_TERM_CACHE.set(cacheKey, instantMs);
        return instantMs;
      }
      function getSolarTerm2(year, index) {
        const ms = solarTermInstantMs(year, index);
        return {
          index,
          name: exports.SOLAR_TERM_NAMES[index],
          hanja: exports.SOLAR_TERM_NAMES_HANJA[index],
          date: new Date(ms)
        };
      }
      function getSolarTermsOfYear(year) {
        return Array.from({ length: 24 }, (_, i) => getSolarTerm2(year, i));
      }
      function sajuYearForInstant(instantMs, calendarYear) {
        (0, validation_1.assertFiniteNumber)(instantMs, "\uC808\uB300 \uC21C\uAC04(instantMs)");
        const lichunMs = solarTermInstantMs(calendarYear, LICHUN_INDEX);
        return instantMs < lichunMs ? calendarYear - 1 : calendarYear;
      }
      var JEOL_TO_MONTH = [
        [2, 1],
        [4, 2],
        [6, 3],
        [8, 4],
        [10, 5],
        [12, 6],
        [14, 7],
        [16, 8],
        [18, 9],
        [20, 10],
        [22, 11],
        [0, 12]
      ];
      function sajuMonthForInstant(instantMs) {
        (0, validation_1.assertFiniteNumber)(instantMs, "\uC808\uB300 \uC21C\uAC04(instantMs)");
        const year = new Date(instantMs).getUTCFullYear();
        let bestBoundary = -Infinity;
        let month = 12;
        for (const yr of [year - 1, year, year + 1]) {
          for (const [index, mon] of JEOL_TO_MONTH) {
            const boundary = solarTermInstantMs(yr, index);
            if (boundary <= instantMs && boundary > bestBoundary) {
              bestBoundary = boundary;
              month = mon;
            }
          }
        }
        return month;
      }
    }
  });

  // node_modules/manseryeok/dist/pillars.js
  var require_pillars = __commonJS({
    "node_modules/manseryeok/dist/pillars.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.computeFourPillars = computeFourPillars;
      var constants_1 = require_constants();
      var ganji_1 = require_ganji();
      var solar_terms_1 = require_solar_terms();
      var MS_PER_DAY = 864e5;
      function mod(n, m) {
        return (n % m + m) % m;
      }
      function getYearPillar(sajuYear) {
        return {
          heavenlyStem: constants_1.HEAVENLY_STEMS[mod(sajuYear - 4, 10)],
          earthlyBranch: constants_1.EARTHLY_BRANCHES[mod(sajuYear - 4, 12)]
        };
      }
      function getMonthPillar(sajuYear, monthNumber) {
        const yearStem = mod(sajuYear - 4, 10);
        const yearStemMod5 = yearStem % 5;
        const monthStemIndex = (yearStemMod5 * 2 + monthNumber + 1) % 10;
        return {
          heavenlyStem: constants_1.HEAVENLY_STEMS[monthStemIndex],
          earthlyBranch: constants_1.MONTH_BRANCHES[monthNumber]
        };
      }
      function ganjiIndexForDate(year, month, day) {
        const anchorMs = Date.UTC(constants_1.DAY_PILLAR_ANCHOR.year, constants_1.DAY_PILLAR_ANCHOR.month - 1, constants_1.DAY_PILLAR_ANCHOR.day);
        const targetMs = Date.UTC(year, month - 1, day);
        const daysDiff = Math.round((targetMs - anchorMs) / MS_PER_DAY);
        return mod(constants_1.DAY_PILLAR_ANCHOR.ganjiIndex + daysDiff, 60);
      }
      function computeDayPillar(apparentMs, dayBoundary) {
        const d = new Date(apparentMs);
        const baseGanji = ganjiIndexForDate(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
        const isLateZi = d.getUTCHours() >= 23;
        const nextGanji = (baseGanji + 1) % 60;
        let dayGanji = baseGanji;
        let hourStemGanji = baseGanji;
        if (isLateZi) {
          if (dayBoundary === "jasi") {
            dayGanji = nextGanji;
            hourStemGanji = nextGanji;
          } else if (dayBoundary === "splitJasi") {
            hourStemGanji = nextGanji;
          }
        }
        return { pillar: (0, ganji_1.pillarFromGanji)(dayGanji), dayStemIndex: hourStemGanji % 10 };
      }
      function shichenForApparent(apparentMs) {
        const d = new Date(apparentMs);
        const totalMinutes = d.getUTCHours() * 60 + d.getUTCMinutes();
        return Math.floor((totalMinutes + 60) % 1440 / 120);
      }
      function getHourPillar(dayStemIndex, shichen) {
        const hourStemBase = dayStemIndex % 5 * 2;
        const hourStemIndex = (hourStemBase + shichen) % 10;
        return {
          heavenlyStem: constants_1.HEAVENLY_STEMS[hourStemIndex],
          earthlyBranch: constants_1.EARTHLY_BRANCHES[shichen]
        };
      }
      function computeFourPillars(resolved, calendarYear, dayBoundary) {
        const sajuYear = (0, solar_terms_1.sajuYearForInstant)(resolved.instantUTCms, calendarYear);
        const monthNumber = (0, solar_terms_1.sajuMonthForInstant)(resolved.instantUTCms);
        const yearPillar = getYearPillar(sajuYear);
        const monthPillar = getMonthPillar(sajuYear, monthNumber);
        const { pillar: dayPillar, dayStemIndex } = computeDayPillar(resolved.apparentMs, dayBoundary);
        const shichen = shichenForApparent(resolved.apparentMs);
        const hourPillar = getHourPillar(dayStemIndex, shichen);
        return { year: yearPillar, month: monthPillar, day: dayPillar, hour: hourPillar };
      }
    }
  });

  // node_modules/manseryeok/dist/features/ten-gods.js
  var require_ten_gods = __commonJS({
    "node_modules/manseryeok/dist/features/ten-gods.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getTenGod = getTenGod2;
      exports.getBranchTenGod = getBranchTenGod2;
      exports.getTenGodChart = getTenGodChart;
      var constants_1 = require_constants();
      var elements_1 = require_elements();
      var validation_1 = require_validation();
      function getTenGod2(dayMaster, target) {
        const dayEl = (0, elements_1.getHeavenlyStemElement)(dayMaster);
        const targetEl = (0, elements_1.getHeavenlyStemElement)(target);
        const sameYinYang = (0, elements_1.getHeavenlyStemYinYang)(dayMaster) === (0, elements_1.getHeavenlyStemYinYang)(target);
        if (targetEl === dayEl) {
          return sameYinYang ? "\uBE44\uACAC" : "\uAC81\uC7AC";
        }
        if (constants_1.ELEMENT_GENERATES[dayEl] === targetEl) {
          return sameYinYang ? "\uC2DD\uC2E0" : "\uC0C1\uAD00";
        }
        if (constants_1.ELEMENT_CONTROLS[dayEl] === targetEl) {
          return sameYinYang ? "\uD3B8\uC7AC" : "\uC815\uC7AC";
        }
        if (constants_1.ELEMENT_CONTROLS[targetEl] === dayEl) {
          return sameYinYang ? "\uD3B8\uAD00" : "\uC815\uAD00";
        }
        return sameYinYang ? "\uD3B8\uC778" : "\uC815\uC778";
      }
      function getBranchTenGod2(dayMaster, branch) {
        (0, validation_1.assertEarthlyBranch)(branch);
        return getTenGod2(dayMaster, constants_1.BRANCH_MAIN_STEM[branch]);
      }
      function getTenGodChart(pillars) {
        const dayMaster = pillars.day.heavenlyStem;
        return {
          year: {
            stem: getTenGod2(dayMaster, pillars.year.heavenlyStem),
            branch: getBranchTenGod2(dayMaster, pillars.year.earthlyBranch)
          },
          month: {
            stem: getTenGod2(dayMaster, pillars.month.heavenlyStem),
            branch: getBranchTenGod2(dayMaster, pillars.month.earthlyBranch)
          },
          day: {
            stem: "\uC77C\uAC04",
            branch: getBranchTenGod2(dayMaster, pillars.day.earthlyBranch)
          },
          hour: {
            stem: getTenGod2(dayMaster, pillars.hour.heavenlyStem),
            branch: getBranchTenGod2(dayMaster, pillars.hour.earthlyBranch)
          }
        };
      }
    }
  });

  // node_modules/manseryeok/dist/features/void-branches.js
  var require_void_branches = __commonJS({
    "node_modules/manseryeok/dist/features/void-branches.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getVoidBranches = getVoidBranches;
      var constants_1 = require_constants();
      var ganji_1 = require_ganji();
      var validation_1 = require_validation();
      function getVoidBranches(dayStem, dayBranch) {
        (0, validation_1.assertHeavenlyStem)(dayStem, "\uC77C\uAC04(dayStem)");
        (0, validation_1.assertEarthlyBranch)(dayBranch, "\uC77C\uC9C0(dayBranch)");
        const dayGanji = (0, ganji_1.ganjiIndexOf)(constants_1.HEAVENLY_STEMS.indexOf(dayStem), constants_1.EARTHLY_BRANCHES.indexOf(dayBranch));
        const xunStartBranch = (dayGanji - dayGanji % 10) % 12;
        return [
          constants_1.EARTHLY_BRANCHES[(xunStartBranch + 10) % 12],
          constants_1.EARTHLY_BRANCHES[(xunStartBranch + 11) % 12]
        ];
      }
    }
  });

  // node_modules/manseryeok/dist/features/luck-pillars.js
  var require_luck_pillars = __commonJS({
    "node_modules/manseryeok/dist/features/luck-pillars.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getLuckPillars = getLuckPillars;
      var constants_1 = require_constants();
      var ganji_1 = require_ganji();
      var solar_terms_1 = require_solar_terms();
      var validation_1 = require_validation();
      var MS_PER_DAY = 864e5;
      var JEOL_INDICES = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22];
      function collectJeolInstants(birthYear) {
        const result = [];
        for (let y = birthYear - 1; y <= birthYear + 1; y++) {
          for (const idx of JEOL_INDICES) {
            result.push((0, solar_terms_1.solarTermInstantMs)(y, idx));
          }
        }
        return result.sort((a, b) => a - b);
      }
      function getLuckPillars(params) {
        const { instantUTCms, birthYear, monthPillar, sajuYearStemIndex, gender, count = 10 } = params;
        (0, validation_1.assertFiniteNumber)(instantUTCms, "\uCD9C\uC0DD \uC808\uB300 \uC21C\uAC04(instantUTCms)");
        (0, validation_1.assertIntegerInRange)(birthYear, 101, 9998, "\uC785\uB825 \uC591\uB825 \uC5F0\uB3C4(birthYear)");
        (0, validation_1.assertPillar)(monthPillar, "\uC6D4\uC8FC(monthPillar)");
        (0, validation_1.assertIntegerInRange)(sajuYearStemIndex, 0, 9, "\uC0AC\uC8FC \uC5F0\uAC04 \uC778\uB371\uC2A4(sajuYearStemIndex)");
        (0, validation_1.assertGender)(gender);
        (0, validation_1.assertIntegerInRange)(count, 1, 120, "\uB300\uC6B4 \uAC1C\uC218(count)");
        const yangYear = sajuYearStemIndex % 2 === 0;
        const male = gender === "male";
        const forward = yangYear && male || !yangYear && !male;
        const jeols = collectJeolInstants(birthYear);
        let days;
        if (forward) {
          const next = jeols.find((ms) => ms > instantUTCms);
          days = next ? (next - instantUTCms) / MS_PER_DAY : 0;
        } else {
          const prev = [...jeols].reverse().find((ms) => ms <= instantUTCms);
          days = prev ? (instantUTCms - prev) / MS_PER_DAY : 0;
        }
        const startAge = Math.max(1, Math.round(days / 3));
        let startYears = Math.floor(days / 3);
        const remMonths = (days - startYears * 3) * 4;
        let startMonths = Math.floor(remMonths);
        let startDays = Math.round((remMonths - startMonths) * 30);
        if (startDays >= 30) {
          startDays -= 30;
          startMonths += 1;
        }
        if (startMonths >= 12) {
          startMonths -= 12;
          startYears += 1;
        }
        const monthGanji = (0, ganji_1.ganjiIndexOf)(constants_1.HEAVENLY_STEMS.indexOf(monthPillar.heavenlyStem), constants_1.EARTHLY_BRANCHES.indexOf(monthPillar.earthlyBranch));
        const pillars = [];
        for (let i = 0; i < count; i++) {
          const step = i + 1;
          const ganji = forward ? (monthGanji + step) % 60 : ((monthGanji - step) % 60 + 60) % 60;
          const pillar = (0, ganji_1.pillarFromGanji)(ganji);
          pillars.push({
            age: startAge + i * 10,
            pillar,
            korean: `${pillar.heavenlyStem}${pillar.earthlyBranch}`
          });
        }
        return { forward, startAge, startYears, startMonths, startDays, pillars };
      }
    }
  });

  // node_modules/manseryeok/dist/index.js
  var require_dist = __commonJS({
    "node_modules/manseryeok/dist/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.DEFAULT_LONGITUDE = exports.getLuckPillars = exports.getVoidBranches = exports.getTenGodChart = exports.getBranchTenGod = exports.getTenGod = exports.equationOfTimeMinutes = exports.apparentSolarLongitude = exports.SOLAR_TERM_NAMES_HANJA = exports.SOLAR_TERM_NAMES = exports.getSolarTermsOfYear = exports.getSolarTerm = exports.LUNAR_MAX_YEAR = exports.LUNAR_MIN_YEAR = exports.isValidSolarDate = exports.solarToLunar = exports.lunarToSolar = exports.getEarthlyBranchElement = exports.getEarthlyBranchYinYang = exports.getHeavenlyStemElement = exports.getHeavenlyStemYinYang = exports.TEN_GOD_HANJA = exports.FIVE_ELEMENTS = exports.YIN_YANG = exports.EARTHLY_BRANCHES_HANJA = exports.EARTHLY_BRANCHES = exports.HEAVENLY_STEMS_HANJA = exports.HEAVENLY_STEMS = void 0;
      exports.calculateFourPillars = calculateFourPillars2;
      exports.fourPillarsToString = fourPillarsToString;
      var constants_1 = require_constants();
      var elements_1 = require_elements();
      var convert_1 = require_convert();
      var lunar_data_1 = require_lunar_data();
      var solar_terms_data_1 = require_solar_terms_data();
      var true_solar_time_1 = require_true_solar_time();
      var pillars_1 = require_pillars();
      var ten_gods_1 = require_ten_gods();
      var void_branches_1 = require_void_branches();
      var luck_pillars_1 = require_luck_pillars();
      var validation_1 = require_validation();
      var constants_2 = require_constants();
      Object.defineProperty(exports, "HEAVENLY_STEMS", { enumerable: true, get: function() {
        return constants_2.HEAVENLY_STEMS;
      } });
      Object.defineProperty(exports, "HEAVENLY_STEMS_HANJA", { enumerable: true, get: function() {
        return constants_2.HEAVENLY_STEMS_HANJA;
      } });
      Object.defineProperty(exports, "EARTHLY_BRANCHES", { enumerable: true, get: function() {
        return constants_2.EARTHLY_BRANCHES;
      } });
      Object.defineProperty(exports, "EARTHLY_BRANCHES_HANJA", { enumerable: true, get: function() {
        return constants_2.EARTHLY_BRANCHES_HANJA;
      } });
      Object.defineProperty(exports, "YIN_YANG", { enumerable: true, get: function() {
        return constants_2.YIN_YANG;
      } });
      Object.defineProperty(exports, "FIVE_ELEMENTS", { enumerable: true, get: function() {
        return constants_2.FIVE_ELEMENTS;
      } });
      Object.defineProperty(exports, "TEN_GOD_HANJA", { enumerable: true, get: function() {
        return constants_2.TEN_GOD_HANJA;
      } });
      var elements_2 = require_elements();
      Object.defineProperty(exports, "getHeavenlyStemYinYang", { enumerable: true, get: function() {
        return elements_2.getHeavenlyStemYinYang;
      } });
      Object.defineProperty(exports, "getHeavenlyStemElement", { enumerable: true, get: function() {
        return elements_2.getHeavenlyStemElement;
      } });
      Object.defineProperty(exports, "getEarthlyBranchYinYang", { enumerable: true, get: function() {
        return elements_2.getEarthlyBranchYinYang;
      } });
      Object.defineProperty(exports, "getEarthlyBranchElement", { enumerable: true, get: function() {
        return elements_2.getEarthlyBranchElement;
      } });
      var convert_2 = require_convert();
      Object.defineProperty(exports, "lunarToSolar", { enumerable: true, get: function() {
        return convert_2.lunarToSolar;
      } });
      Object.defineProperty(exports, "solarToLunar", { enumerable: true, get: function() {
        return convert_2.solarToLunar;
      } });
      Object.defineProperty(exports, "isValidSolarDate", { enumerable: true, get: function() {
        return convert_2.isValidSolarDate;
      } });
      var lunar_data_2 = require_lunar_data();
      Object.defineProperty(exports, "LUNAR_MIN_YEAR", { enumerable: true, get: function() {
        return lunar_data_2.LUNAR_MIN_YEAR;
      } });
      Object.defineProperty(exports, "LUNAR_MAX_YEAR", { enumerable: true, get: function() {
        return lunar_data_2.LUNAR_MAX_YEAR;
      } });
      var solar_terms_1 = require_solar_terms();
      Object.defineProperty(exports, "getSolarTerm", { enumerable: true, get: function() {
        return solar_terms_1.getSolarTerm;
      } });
      Object.defineProperty(exports, "getSolarTermsOfYear", { enumerable: true, get: function() {
        return solar_terms_1.getSolarTermsOfYear;
      } });
      Object.defineProperty(exports, "SOLAR_TERM_NAMES", { enumerable: true, get: function() {
        return solar_terms_1.SOLAR_TERM_NAMES;
      } });
      Object.defineProperty(exports, "SOLAR_TERM_NAMES_HANJA", { enumerable: true, get: function() {
        return solar_terms_1.SOLAR_TERM_NAMES_HANJA;
      } });
      var sun_longitude_1 = require_sun_longitude();
      Object.defineProperty(exports, "apparentSolarLongitude", { enumerable: true, get: function() {
        return sun_longitude_1.apparentSolarLongitude;
      } });
      Object.defineProperty(exports, "equationOfTimeMinutes", { enumerable: true, get: function() {
        return sun_longitude_1.equationOfTimeMinutes;
      } });
      var ten_gods_2 = require_ten_gods();
      Object.defineProperty(exports, "getTenGod", { enumerable: true, get: function() {
        return ten_gods_2.getTenGod;
      } });
      Object.defineProperty(exports, "getBranchTenGod", { enumerable: true, get: function() {
        return ten_gods_2.getBranchTenGod;
      } });
      Object.defineProperty(exports, "getTenGodChart", { enumerable: true, get: function() {
        return ten_gods_2.getTenGodChart;
      } });
      var void_branches_2 = require_void_branches();
      Object.defineProperty(exports, "getVoidBranches", { enumerable: true, get: function() {
        return void_branches_2.getVoidBranches;
      } });
      var luck_pillars_2 = require_luck_pillars();
      Object.defineProperty(exports, "getLuckPillars", { enumerable: true, get: function() {
        return luck_pillars_2.getLuckPillars;
      } });
      var true_solar_time_2 = require_true_solar_time();
      Object.defineProperty(exports, "DEFAULT_LONGITUDE", { enumerable: true, get: function() {
        return true_solar_time_2.DEFAULT_LONGITUDE;
      } });
      function validateBirthInfo(birthInfo) {
        if (birthInfo === null || typeof birthInfo !== "object") {
          throw new TypeError("\uC0DD\uB144\uC6D4\uC77C\uC2DC \uC815\uBCF4(birthInfo)\uB294 \uAC1D\uCCB4\uC5EC\uC57C \uD569\uB2C8\uB2E4.");
        }
        const { year, month, day, hour, minute } = birthInfo;
        if (birthInfo.isLunar !== void 0) {
          (0, validation_1.assertBoolean)(birthInfo.isLunar, "\uC74C\uB825 \uC5EC\uBD80(isLunar)");
        }
        if (birthInfo.isLeapMonth !== void 0) {
          (0, validation_1.assertBoolean)(birthInfo.isLeapMonth, "\uC724\uB2EC \uC5EC\uBD80(isLeapMonth)");
        }
        if (birthInfo.dayBoundary !== void 0) {
          (0, validation_1.assertDayBoundary)(birthInfo.dayBoundary);
        }
        if (birthInfo.gender !== void 0) {
          (0, validation_1.assertGender)(birthInfo.gender);
        }
        if (birthInfo.trueSolarTime !== void 0) {
          const { trueSolarTime } = birthInfo;
          if (trueSolarTime === null || typeof trueSolarTime !== "object" || Array.isArray(trueSolarTime)) {
            throw new TypeError("\uC9C4\uD0DC\uC591\uC2DC \uC635\uC158(trueSolarTime)\uC740 \uAC1D\uCCB4\uC5EC\uC57C \uD569\uB2C8\uB2E4.");
          }
          if (trueSolarTime.longitude !== void 0) {
            (0, validation_1.assertFiniteNumber)(trueSolarTime.longitude, "\uCD9C\uC0DD\uC9C0 \uACBD\uB3C4(trueSolarTime.longitude)");
            if (trueSolarTime.longitude < -180 || trueSolarTime.longitude > 180) {
              throw new RangeError(`\uCD9C\uC0DD\uC9C0 \uACBD\uB3C4(trueSolarTime.longitude)\uB294 -180~180 \uBC94\uC704\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${trueSolarTime.longitude}`);
            }
          }
          (0, validation_1.assertOptionalBoolean)(trueSolarTime.applyEquationOfTime, "\uADE0\uC2DC\uCC28 \uBCF4\uC815 \uC5EC\uBD80(trueSolarTime.applyEquationOfTime)");
          (0, validation_1.assertOptionalBoolean)(trueSolarTime.applyHistoricalDst, "\uACFC\uAC70 \uD45C\uC900\uC2DC\xB7\uC11C\uBA38\uD0C0\uC784 \uBCF4\uC815 \uC5EC\uBD80(trueSolarTime.applyHistoricalDst)");
        }
        const minYear = solar_terms_data_1.SOLAR_TERM_DATA_MIN_YEAR;
        const maxYear = birthInfo.isLunar ? lunar_data_1.LUNAR_MAX_YEAR : solar_terms_data_1.SOLAR_TERM_DATA_MAX_YEAR;
        if (!Number.isInteger(year) || year < minYear || year > maxYear) {
          throw new RangeError(`\uC5F0\uB3C4(year)\uB294 ${minYear}~${maxYear} \uC815\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${year}`);
        }
        if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
          throw new RangeError(`\uC2DC(hour)\uB294 0~23 \uC815\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${hour}`);
        }
        if (!Number.isInteger(minute) || minute < 0 || minute > 59) {
          throw new RangeError(`\uBD84(minute)\uC740 0~59 \uC815\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${minute}`);
        }
        if (birthInfo.isLunar) {
          if (!Number.isInteger(month) || month < 1 || month > 12) {
            throw new RangeError(`\uC6D4(month)\uC740 1~12 \uC815\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${month}`);
          }
          if (!Number.isInteger(day) || day < 1 || day > 30) {
            throw new RangeError(`\uC74C\uB825 \uC77C(day)\uC740 1~30 \uC815\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${day}`);
          }
        } else if (!(0, convert_1.isValidSolarDate)(year, month, day)) {
          throw new RangeError(`\uC720\uD6A8\uD558\uC9C0 \uC54A\uC740 \uC591\uB825 \uB0A0\uC9DC\uC785\uB2C8\uB2E4: ${year}-${month}-${day}`);
        }
      }
      function hanjaOf(pillar) {
        return constants_1.HEAVENLY_STEMS_HANJA[constants_1.HEAVENLY_STEMS.indexOf(pillar.heavenlyStem)] + constants_1.EARTHLY_BRANCHES_HANJA[constants_1.EARTHLY_BRANCHES.indexOf(pillar.earthlyBranch)];
      }
      function elementOf(pillar) {
        return {
          stem: (0, elements_1.getHeavenlyStemElement)(pillar.heavenlyStem),
          branch: (0, elements_1.getEarthlyBranchElement)(pillar.earthlyBranch)
        };
      }
      function yinYangOf(pillar) {
        return {
          stem: (0, elements_1.getHeavenlyStemYinYang)(pillar.heavenlyStem),
          branch: (0, elements_1.getEarthlyBranchYinYang)(pillar.earthlyBranch)
        };
      }
      function calculateFourPillars2(birthInfo) {
        validateBirthInfo(birthInfo);
        const { hour, minute } = birthInfo;
        let { year, month, day } = birthInfo;
        if (birthInfo.isLunar) {
          const solar = (0, convert_1.lunarToSolar)(year, month, day, birthInfo.isLeapMonth ?? false);
          year = solar.year;
          month = solar.month;
          day = solar.day;
        }
        const resolved = (0, true_solar_time_1.resolveInstant)(year, month, day, hour, minute, birthInfo.trueSolarTime);
        const dayBoundary = birthInfo.dayBoundary ?? "midnight";
        const pillars = (0, pillars_1.computeFourPillars)(resolved, year, dayBoundary);
        const fourPillars = {
          year: pillars.year,
          month: pillars.month,
          day: pillars.day,
          hour: pillars.hour
        };
        const tenGods = (0, ten_gods_1.getTenGodChart)(fourPillars);
        const voidBranches = (0, void_branches_1.getVoidBranches)(pillars.day.heavenlyStem, pillars.day.earthlyBranch);
        let luckPillars;
        if (birthInfo.gender) {
          luckPillars = (0, luck_pillars_1.getLuckPillars)({
            instantUTCms: resolved.instantUTCms,
            birthYear: year,
            monthPillar: pillars.month,
            sajuYearStemIndex: constants_1.HEAVENLY_STEMS.indexOf(pillars.year.heavenlyStem),
            gender: birthInfo.gender
          });
        }
        const yearString = `${pillars.year.heavenlyStem}${pillars.year.earthlyBranch}`;
        const monthString = `${pillars.month.heavenlyStem}${pillars.month.earthlyBranch}`;
        const dayString = `${pillars.day.heavenlyStem}${pillars.day.earthlyBranch}`;
        const hourString = `${pillars.hour.heavenlyStem}${pillars.hour.earthlyBranch}`;
        const yearHanja = hanjaOf(pillars.year);
        const monthHanja = hanjaOf(pillars.month);
        const dayHanja = hanjaOf(pillars.day);
        const hourHanja = hanjaOf(pillars.hour);
        return {
          ...fourPillars,
          yearElement: elementOf(pillars.year),
          monthElement: elementOf(pillars.month),
          dayElement: elementOf(pillars.day),
          hourElement: elementOf(pillars.hour),
          yearYinYang: yinYangOf(pillars.year),
          monthYinYang: yinYangOf(pillars.month),
          dayYinYang: yinYangOf(pillars.day),
          hourYinYang: yinYangOf(pillars.hour),
          yearString,
          monthString,
          dayString,
          hourString,
          yearHanja,
          monthHanja,
          dayHanja,
          hourHanja,
          tenGods,
          voidBranches,
          luckPillars,
          toString() {
            return fourPillarsToString(fourPillars);
          },
          toObject() {
            return { year: yearString, month: monthString, day: dayString, hour: hourString };
          },
          toHanjaObject() {
            return {
              year: { korean: yearString, hanja: yearHanja },
              month: { korean: monthString, hanja: monthHanja },
              day: { korean: dayString, hanja: dayHanja },
              hour: { korean: hourString, hanja: hourHanja }
            };
          },
          toHanjaString() {
            return `${yearHanja}\u5E74\u67F1, ${monthHanja}\u6708\u67F1, ${dayHanja}\u65E5\u67F1, ${hourHanja}\u6642\u67F1`;
          }
        };
      }
      function fourPillarsToString(fourPillars) {
        const { year, month, day, hour } = fourPillars;
        (0, validation_1.assertPillar)(year, "year");
        (0, validation_1.assertPillar)(month, "month");
        (0, validation_1.assertPillar)(day, "day");
        (0, validation_1.assertPillar)(hour, "hour");
        return [
          `${year.heavenlyStem}${year.earthlyBranch}\uC5F0\uC8FC`,
          `${month.heavenlyStem}${month.earthlyBranch}\uC6D4\uC8FC`,
          `${day.heavenlyStem}${day.earthlyBranch}\uC77C\uC8FC`,
          `${hour.heavenlyStem}${hour.earthlyBranch}\uC2DC\uC8FC`
        ].join(", ");
      }
    }
  });

  // src/app.js
  var app_exports = {};
  __export(app_exports, {
    BIRTH_PLACES: () => BIRTH_PLACES,
    TWELVE_HOURS: () => TWELVE_HOURS,
    ZODIACS: () => ZODIACS,
    analyzeCompatibility: () => analyzeCompatibility,
    buildAlmanac: () => buildAlmanac,
    buildBiorhythm: () => buildBiorhythm,
    buildNewYear: () => buildNewYear,
    buildTodayFortune: () => buildTodayFortune,
    buildTojeong: () => buildTojeong,
    buildWeeklyLotto: () => buildWeeklyLotto,
    buildZodiacFortune: () => buildZodiacFortune,
    calculateSaju: () => calculateSaju,
    compareSaju: () => compareSaju,
    correctedBirthTimeLabel: () => correctedBirthTimeLabel,
    formatSajuTime: () => formatSajuTime,
    getBirthPlace: () => getBirthPlace,
    getCareerRecommendation: () => getCareerRecommendation,
    getDailyReading: () => getDailyReading,
    getGyeokgukDisplayBasis: () => getGyeokgukDisplayBasis,
    getTerm: () => getTerm,
    getTopTenGods: () => getTopTenGods,
    getTraditionalHour: () => getTraditionalHour,
    getUserZodiac: () => getUserZodiac,
    interpretDream: () => interpretDream,
    interpretSaju: () => interpretSaju,
    isValidSexagenaryPillar: () => isValidSexagenaryPillar,
    koreanParticle: () => koreanParticle,
    mountShareCardActions: () => mountShareCardActions,
    solarTermKst: () => solarTermKst,
    tarotCards: () => tarotCards,
    traditionalHourForTime: () => traditionalHourForTime,
    traditionalTimeLabel: () => traditionalTimeLabel
  });

  // src/birth-places.js
  var BIRTH_PLACES = [
    { id: "utc-minus-12", offset: "-12:00", en: "(UTC-12:00) International Date Line West", ko: "(UTC-12:00) \uB0A0\uC9DC \uBCC0\uACBD\uC120 \uC11C\uCABD", timezone: "Etc/GMT+12", longitude: -170 },
    { id: "utc-minus-11", offset: "-11:00", en: "(UTC-11:00) Samoa", ko: "(UTC-11:00) \uC0AC\uBAA8\uC544", timezone: "Pacific/Pago_Pago", longitude: -170.7 },
    { id: "utc-minus-10", offset: "-10:00", en: "(UTC-10:00) Hawaii", ko: "(UTC-10:00) \uD558\uC640\uC774", timezone: "Pacific/Honolulu", longitude: -157.8583 },
    { id: "utc-minus-9-30", offset: "-09:30", en: "(UTC-09:30) Marquesas Islands", ko: "(UTC-09:30) \uB9C8\uB974\uD0A4\uC988 \uC81C\uB3C4", timezone: "Pacific/Marquesas", longitude: -139 },
    { id: "utc-minus-9", offset: "-09:00", en: "(UTC-09:00) Alaska", ko: "(UTC-09:00) \uC54C\uB798\uC2A4\uCE74", timezone: "America/Anchorage", longitude: -149.9 },
    { id: "los-angeles", offset: "-08:00", en: "(UTC-08:00) Pacific Time (US & Canada)", ko: "(UTC-08:00) \uD0DC\uD3C9\uC591 \uD45C\uC900\uC2DC (\uBBF8\uAD6D \uBC0F \uCE90\uB098\uB2E4)", timezone: "America/Los_Angeles", longitude: -118.2437 },
    { id: "vancouver", offset: "-08:00", en: "(UTC-08:00) Vancouver, Canada", ko: "(UTC-08:00) \uBC34\uCFE0\uBC84, \uCE90\uB098\uB2E4", timezone: "America/Vancouver", longitude: -123.1207 },
    { id: "utc-minus-7", offset: "-07:00", en: "(UTC-07:00) Mountain Time (US & Canada)", ko: "(UTC-07:00) \uC0B0\uC545 \uD45C\uC900\uC2DC (\uBBF8\uAD6D \uBC0F \uCE90\uB098\uB2E4)", timezone: "America/Denver", longitude: -104.9903 },
    { id: "arizona", offset: "-07:00", en: "(UTC-07:00) Arizona", ko: "(UTC-07:00) \uC560\uB9AC\uC870\uB098", timezone: "America/Phoenix", longitude: -112.074 },
    { id: "chicago", offset: "-06:00", en: "(UTC-06:00) Central Time (US & Canada)", ko: "(UTC-06:00) \uC911\uBD80 \uD45C\uC900\uC2DC (\uBBF8\uAD6D \uBC0F \uCE90\uB098\uB2E4)", timezone: "America/Chicago", longitude: -87.6298 },
    { id: "new-york", offset: "-05:00", en: "(UTC-05:00) Eastern Time (US & Canada)", ko: "(UTC-05:00) \uB3D9\uBD80 \uD45C\uC900\uC2DC (\uBBF8\uAD6D \uBC0F \uCE90\uB098\uB2E4)", timezone: "America/New_York", longitude: -74.006 },
    { id: "toronto", offset: "-05:00", en: "(UTC-05:00) Toronto, Canada", ko: "(UTC-05:00) \uD1A0\uB860\uD1A0, \uCE90\uB098\uB2E4", timezone: "America/Toronto", longitude: -79.3832 },
    { id: "utc-minus-4", offset: "-04:00", en: "(UTC-04:00) Atlantic Time (Canada)", ko: "(UTC-04:00) \uB300\uC11C\uC591 \uD45C\uC900\uC2DC (\uCE90\uB098\uB2E4)", timezone: "America/Halifax", longitude: -63.5752 },
    { id: "utc-minus-3-30", offset: "-03:30", en: "(UTC-03:30) Newfoundland", ko: "(UTC-03:30) \uB274\uD380\uB4E4\uB79C\uB4DC", timezone: "America/St_Johns", longitude: -52.7126 },
    { id: "utc-minus-3", offset: "-03:00", en: "(UTC-03:00) Brasilia", ko: "(UTC-03:00) \uBE0C\uB77C\uC9C8\uB9AC\uC544", timezone: "America/Sao_Paulo", longitude: -46.6333 },
    { id: "utc-minus-2", offset: "-02:00", en: "(UTC-02:00) Mid-Atlantic", ko: "(UTC-02:00) \uC911\uBD80 \uB300\uC11C\uC591", timezone: "America/Noronha", longitude: -32.4297 },
    { id: "utc-minus-1", offset: "-01:00", en: "(UTC-01:00) Azores", ko: "(UTC-01:00) \uC544\uC870\uB808\uC2A4", timezone: "Atlantic/Azores", longitude: -25.6756 },
    { id: "london", offset: "+00:00", en: "(UTC+00:00) London, Dublin, Lisbon (GMT/BST)", ko: "(UTC+00:00) \uB7F0\uB358\xB7\uB354\uBE14\uB9B0\xB7\uB9AC\uC2A4\uBCF8 (GMT/BST)", timezone: "Europe/London", longitude: -0.1276 },
    { id: "berlin", offset: "+01:00", en: "(UTC+01:00) Berlin, Paris, Rome (CET)", ko: "(UTC+01:00) \uBCA0\uB97C\uB9B0\xB7\uD30C\uB9AC\xB7\uB85C\uB9C8 (CET)", timezone: "Europe/Berlin", longitude: 13.405 },
    { id: "paris", offset: "+01:00", en: "(UTC+01:00) Paris, France (CET)", ko: "(UTC+01:00) \uD30C\uB9AC, \uD504\uB791\uC2A4 (CET)", timezone: "Europe/Paris", longitude: 2.3522 },
    { id: "utc-plus-2", offset: "+02:00", en: "(UTC+02:00) Athens, Bucharest", ko: "(UTC+02:00) \uC544\uD14C\uB124\xB7\uBD80\uCFE0\uB808\uC288\uD2F0", timezone: "Europe/Athens", longitude: 23.7275 },
    { id: "utc-plus-3", offset: "+03:00", en: "(UTC+03:00) Moscow, Istanbul", ko: "(UTC+03:00) \uBAA8\uC2A4\uD06C\uBC14\xB7\uC774\uC2A4\uD0C4\uBD88", timezone: "Europe/Moscow", longitude: 37.6173 },
    { id: "utc-plus-3-30", offset: "+03:30", en: "(UTC+03:30) Tehran", ko: "(UTC+03:30) \uD14C\uD5E4\uB780", timezone: "Asia/Tehran", longitude: 51.389 },
    { id: "utc-plus-4", offset: "+04:00", en: "(UTC+04:00) Abu Dhabi, Muscat", ko: "(UTC+04:00) \uC544\uBD80\uB2E4\uBE44\xB7\uBB34\uC2A4\uCE74\uD2B8", timezone: "Asia/Dubai", longitude: 54.3773 },
    { id: "utc-plus-4-30", offset: "+04:30", en: "(UTC+04:30) Kabul", ko: "(UTC+04:30) \uCE74\uBD88", timezone: "Asia/Kabul", longitude: 69.2075 },
    { id: "utc-plus-5", offset: "+05:00", en: "(UTC+05:00) Islamabad, Karachi", ko: "(UTC+05:00) \uC774\uC2AC\uB77C\uB9C8\uBC14\uB4DC\xB7\uCE74\uB77C\uCE58", timezone: "Asia/Karachi", longitude: 67.0011 },
    { id: "utc-plus-5-30", offset: "+05:30", en: "(UTC+05:30) Chennai, Kolkata, Mumbai, New Delhi", ko: "(UTC+05:30) \uCCB8\uB098\uC774\xB7\uCF5C\uCE74\uD0C0\xB7\uBB44\uBC14\uC774\xB7\uB274\uB378\uB9AC", timezone: "Asia/Kolkata", longitude: 88.3639 },
    { id: "utc-plus-5-45", offset: "+05:45", en: "(UTC+05:45) Kathmandu", ko: "(UTC+05:45) \uCE74\uD2B8\uB9CC\uB450", timezone: "Asia/Kathmandu", longitude: 85.324 },
    { id: "utc-plus-6", offset: "+06:00", en: "(UTC+06:00) Dhaka", ko: "(UTC+06:00) \uB2E4\uCE74", timezone: "Asia/Dhaka", longitude: 90.4125 },
    { id: "utc-plus-6-30", offset: "+06:30", en: "(UTC+06:30) Yangon", ko: "(UTC+06:30) \uC591\uACE4", timezone: "Asia/Yangon", longitude: 96.1951 },
    { id: "utc-plus-7", offset: "+07:00", en: "(UTC+07:00) Bangkok, Hanoi, Jakarta", ko: "(UTC+07:00) \uBC29\uCF55\xB7\uD558\uB178\uC774\xB7\uC790\uCE74\uB974\uD0C0", timezone: "Asia/Bangkok", longitude: 100.5018 },
    { id: "utc-plus-8", offset: "+08:00", en: "(UTC+08:00) Beijing, Hong Kong, Singapore", ko: "(UTC+08:00) \uBCA0\uC774\uC9D5\xB7\uD64D\uCF69\xB7\uC2F1\uAC00\uD3EC\uB974", timezone: "Asia/Singapore", longitude: 103.8198 },
    { id: "hong-kong", offset: "+08:00", en: "(UTC+08:00) Hong Kong", ko: "(UTC+08:00) \uD64D\uCF69", timezone: "Asia/Hong_Kong", longitude: 114.1694 },
    { id: "singapore", offset: "+08:00", en: "(UTC+08:00) Singapore", ko: "(UTC+08:00) \uC2F1\uAC00\uD3EC\uB974", timezone: "Asia/Singapore", longitude: 103.8198 },
    { id: "taipei", offset: "+08:00", en: "(UTC+08:00) Taipei, Taiwan", ko: "(UTC+08:00) \uD0C0\uC774\uBCA0\uC774, \uB300\uB9CC", timezone: "Asia/Taipei", longitude: 121.5654 },
    { id: "utc-plus-8-45", offset: "+08:45", en: "(UTC+08:45) Eucla", ko: "(UTC+08:45) \uC720\uD074\uB77C", timezone: "Australia/Eucla", longitude: 128.8833 },
    { id: "seoul", offset: "+09:00", en: "(UTC+09:00) Seoul (KST)", ko: "(UTC+09:00) \uC11C\uC6B8 (KST)", timezone: "Asia/Seoul", longitude: 126.978 },
    { id: "busan", offset: "+09:00", en: "(UTC+09:00) Busan, South Korea", ko: "(UTC+09:00) \uBD80\uC0B0, \uB300\uD55C\uBBFC\uAD6D", timezone: "Asia/Seoul", longitude: 129.0756 },
    { id: "daegu", offset: "+09:00", en: "(UTC+09:00) Daegu, South Korea", ko: "(UTC+09:00) \uB300\uAD6C, \uB300\uD55C\uBBFC\uAD6D", timezone: "Asia/Seoul", longitude: 128.6014 },
    { id: "incheon", offset: "+09:00", en: "(UTC+09:00) Incheon, South Korea", ko: "(UTC+09:00) \uC778\uCC9C, \uB300\uD55C\uBBFC\uAD6D", timezone: "Asia/Seoul", longitude: 126.7052 },
    { id: "gwangju", offset: "+09:00", en: "(UTC+09:00) Gwangju, South Korea", ko: "(UTC+09:00) \uAD11\uC8FC, \uB300\uD55C\uBBFC\uAD6D", timezone: "Asia/Seoul", longitude: 126.8526 },
    { id: "daejeon", offset: "+09:00", en: "(UTC+09:00) Daejeon, South Korea", ko: "(UTC+09:00) \uB300\uC804, \uB300\uD55C\uBBFC\uAD6D", timezone: "Asia/Seoul", longitude: 127.3845 },
    { id: "ulsan", offset: "+09:00", en: "(UTC+09:00) Ulsan, South Korea", ko: "(UTC+09:00) \uC6B8\uC0B0, \uB300\uD55C\uBBFC\uAD6D", timezone: "Asia/Seoul", longitude: 129.3114 },
    { id: "jeju", offset: "+09:00", en: "(UTC+09:00) Jeju, South Korea", ko: "(UTC+09:00) \uC81C\uC8FC, \uB300\uD55C\uBBFC\uAD6D", timezone: "Asia/Seoul", longitude: 126.5312 },
    { id: "tokyo", offset: "+09:00", en: "(UTC+09:00) Tokyo (JST)", ko: "(UTC+09:00) \uB3C4\uCFC4 (JST)", timezone: "Asia/Tokyo", longitude: 139.6917 },
    { id: "utc-plus-9-30", offset: "+09:30", en: "(UTC+09:30) Adelaide", ko: "(UTC+09:30) \uC560\uB4E4\uB808\uC774\uB4DC", timezone: "Australia/Adelaide", longitude: 138.6007 },
    { id: "sydney", offset: "+10:00", en: "(UTC+10:00) Sydney, Melbourne (AEST)", ko: "(UTC+10:00) \uC2DC\uB4DC\uB2C8\xB7\uBA5C\uBC84\uB978 (AEST)", timezone: "Australia/Sydney", longitude: 151.2093 },
    { id: "melbourne", offset: "+10:00", en: "(UTC+10:00) Melbourne, Australia", ko: "(UTC+10:00) \uBA5C\uBC84\uB978, \uD638\uC8FC", timezone: "Australia/Melbourne", longitude: 144.9631 },
    { id: "utc-plus-10-30", offset: "+10:30", en: "(UTC+10:30) Lord Howe Island", ko: "(UTC+10:30) \uB85C\uB4DC\uD558\uC6B0\uC12C", timezone: "Australia/Lord_Howe", longitude: 159.0833 },
    { id: "utc-plus-11", offset: "+11:00", en: "(UTC+11:00) Solomon Islands, New Caledonia", ko: "(UTC+11:00) \uC194\uB85C\uBAAC \uC81C\uB3C4\xB7\uB274\uCE7C\uB808\uB3C4\uB2C8\uC544", timezone: "Pacific/Noumea", longitude: 166.458 },
    { id: "auckland", offset: "+12:00", en: "(UTC+12:00) Auckland, Wellington", ko: "(UTC+12:00) \uC624\uD074\uB79C\uB4DC\xB7\uC6F0\uB9C1\uD134", timezone: "Pacific/Auckland", longitude: 174.7633 },
    { id: "utc-plus-12-45", offset: "+12:45", en: "(UTC+12:45) Chatham Islands", ko: "(UTC+12:45) \uCC44\uD140 \uC81C\uB3C4", timezone: "Pacific/Chatham", longitude: -176.55 },
    { id: "utc-plus-13", offset: "+13:00", en: "(UTC+13:00) Samoa, Tonga", ko: "(UTC+13:00) \uC0AC\uBAA8\uC544\xB7\uD1B5\uAC00", timezone: "Pacific/Apia", longitude: -171.7514 },
    { id: "utc-plus-14", offset: "+14:00", en: "(UTC+14:00) Kiritimati Island", ko: "(UTC+14:00) \uD0A4\uB9AC\uD2F0\uB9C8\uD2F0\uC12C", timezone: "Pacific/Kiritimati", longitude: -157.4 }
  ];
  function getBirthPlace(id = "seoul") {
    if (id && typeof id === "object" && typeof id.timezone === "string" && Number.isFinite(Number(id.longitude))) return { ...id, longitude: Number(id.longitude) };
    return BIRTH_PLACES.find((place) => place.id === id) || BIRTH_PLACES.find((place) => place.id === "seoul");
  }

  // src/saju.js
  var import_manseryeok = __toESM(require_dist(), 1);
  var ELEMENT_LABELS = { \uBAA9: "\uBAA9", \uD654: "\uD654", \uD1A0: "\uD1A0", \uAE08: "\uAE08", \uC218: "\uC218" };
  var hanjaStems = ["\u7532", "\u4E59", "\u4E19", "\u4E01", "\u620A", "\u5DF1", "\u5E9A", "\u8F9B", "\u58EC", "\u7678"];
  var hanjaBranches = ["\u5B50", "\u4E11", "\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5"];
  var stemHangul = ["\uAC11", "\uC744", "\uBCD1", "\uC815", "\uBB34", "\uAE30", "\uACBD", "\uC2E0", "\uC784", "\uACC4"];
  var branchHangul = ["\uC790", "\uCD95", "\uC778", "\uBB18", "\uC9C4", "\uC0AC", "\uC624", "\uBBF8", "\uC2E0", "\uC720", "\uC220", "\uD574"];
  var monthBranchHiddenStems = { \u5B50: ["\u7678"], \u4E11: ["\u5DF1", "\u7678", "\u8F9B"], \u5BC5: ["\u7532", "\u4E19", "\u620A"], \u536F: ["\u4E59"], \u8FB0: ["\u620A", "\u4E59", "\u7678"], \u5DF3: ["\u4E19", "\u620A", "\u5E9A"], \u5348: ["\u4E01", "\u5DF1"], \u672A: ["\u5DF1", "\u4E01", "\u4E59"], \u7533: ["\u5E9A", "\u58EC", "\u620A"], \u9149: ["\u8F9B"], \u620C: ["\u620A", "\u8F9B", "\u4E01"], \u4EA5: ["\u58EC", "\u7532"] };
  var TEN_GOD_ORDER = ["\uBE44\uACAC", "\uAC81\uC7AC", "\uC2DD\uC2E0", "\uC0C1\uAD00", "\uD3B8\uC7AC", "\uC815\uC7AC", "\uD3B8\uAD00", "\uC815\uAD00", "\uD3B8\uC778", "\uC815\uC778"];
  var samjaeGroups = [{ birth: ["\u5BC5", "\u5348", "\u620C"], years: ["\u7533", "\u9149", "\u620C"] }, { birth: ["\u5DF3", "\u9149", "\u4E11"], years: ["\u4EA5", "\u5B50", "\u4E11"] }, { birth: ["\u7533", "\u5B50", "\u8FB0"], years: ["\u5BC5", "\u536F", "\u8FB0"] }, { birth: ["\u4EA5", "\u536F", "\u672A"], years: ["\u5DF3", "\u5348", "\u672A"] }];
  var hourPeriodIds = ["jasi", "chuksi", "inshi", "myosi", "jinshi", "sashi", "oshi", "mishi", "shinshi", "yushi", "sulshi", "haeshi"];
  var branchRelations = {
    clash: [["\u5B50", "\u5348"], ["\u4E11", "\u672A"], ["\u5BC5", "\u7533"], ["\u536F", "\u9149"], ["\u8FB0", "\u620C"], ["\u5DF3", "\u4EA5"]],
    punishment: [["\u5B50", "\u536F"], ["\u5BC5", "\u5DF3"], ["\u5DF3", "\u7533"], ["\u7533", "\u5BC5"], ["\u4E11", "\u620C"], ["\u620C", "\u672A"], ["\u672A", "\u4E11"]],
    wonjin: [["\u5B50", "\u672A"], ["\u4E11", "\u5348"], ["\u5BC5", "\u9149"], ["\u536F", "\u7533"], ["\u8FB0", "\u4EA5"], ["\u5DF3", "\u620C"]]
  };
  var selfPunishmentBranches = ["\u8FB0", "\u5348", "\u9149", "\u4EA5"];
  var HANJA_READINGS = { \u5B50: "\uC790", \u4E11: "\uCD95", \u5BC5: "\uC778", \u536F: "\uBB18", \u8FB0: "\uC9C4", \u5DF3: "\uC0AC", \u5348: "\uC624", \u672A: "\uBBF8", \u7533: "\uC2E0", \u9149: "\uC720", \u620C: "\uC220", \u4EA5: "\uD574", \u7532: "\uAC11", \u4E59: "\uC744", \u4E19: "\uBCD1", \u4E01: "\uC815", \u620A: "\uBB34", \u5DF1: "\uAE30", \u5E9A: "\uACBD", \u8F9B: "\uC2E0", \u58EC: "\uC784", \u7678: "\uACC4" };
  function koreanParticle(word, withBatchim, withoutBatchim) {
    const chars = [...String(word ?? "")], last = chars.at(-1);
    if (!last) return withoutBatchim;
    const code = last.charCodeAt(0);
    if (code >= 44032 && code <= 55203) return (code - 44032) % 28 ? withBatchim : withoutBatchim;
    const hanja = [...chars].reverse().find((char) => HANJA_READINGS[char]);
    const reading = HANJA_READINGS[hanja];
    if (!reading) return withoutBatchim;
    return (reading.charCodeAt(0) - 44032) % 28 ? withBatchim : withoutBatchim;
  }
  function getCurrentSajuYear(date = /* @__PURE__ */ new Date()) {
    const year = date.getFullYear();
    return date >= (0, import_manseryeok.getSolarTerm)(year, 2).date ? year : year - 1;
  }
  function getBranchInteractions(pillars, daeunPillar = null, annualPillar = null) {
    const sources = ["year", "month", "day", "hour"].map((key) => ({ branch: pillars?.[key]?.[1], source: "natal" })).filter((item) => item.branch);
    if (daeunPillar) sources.push({ branch: String(daeunPillar).slice(-1), source: "daeun" });
    if (annualPillar) sources.push({ branch: String(annualPillar).slice(-1), source: "annual" });
    return Object.fromEntries(Object.entries(branchRelations).map(([type, pairs]) => {
      let match = null;
      for (let i = 0; i < sources.length && !match; i++) for (let j = i + 1; j < sources.length; j++) {
        const first = sources[i], second = sources[j];
        const paired = first.branch !== second.branch && pairs.some((pair) => pair[0] === first.branch && pair[1] === second.branch || pair[1] === first.branch && pair[0] === second.branch);
        const repeated = type === "punishment" && first.branch === second.branch && selfPunishmentBranches.includes(first.branch);
        if (paired || repeated) {
          match = { type, first, second };
          break;
        }
      }
      return [type, match];
    }));
  }
  function hourPeriodForTime(time) {
    const [hour, minute] = String(time || "00:00").split(":").map(Number), decimal = hour + minute / 60;
    if (decimal >= 23.5 || decimal < 1.5) return "jasi";
    return hourPeriodIds[Math.floor((decimal + 1) / 2)] || "jasi";
  }
  function getTopTenGods(tenGods) {
    const counts = /* @__PURE__ */ new Map();
    for (const pillar of Object.values(tenGods || {})) for (const position of ["stem", "branch"]) {
      const god = pillar?.[position];
      if (TEN_GOD_ORDER.includes(god)) counts.set(god, (counts.get(god) || 0) + 1);
    }
    return [...counts].sort(([a, countA], [b, countB]) => countB - countA || TEN_GOD_ORDER.indexOf(a) - TEN_GOD_ORDER.indexOf(b)).slice(0, 2).map(([god]) => god);
  }
  function isValidSexagenaryPillar(pillar) {
    if (typeof pillar !== "string" || pillar.length !== 2) return false;
    const stemIndex = hanjaStems.indexOf(pillar[0]), branchIndex = hanjaBranches.indexOf(pillar[1]);
    return stemIndex >= 0 && branchIndex >= 0 && stemIndex % 2 === branchIndex % 2;
  }
  function getGyeokgukDisplayBasis(gyeokguk, monthPillar) {
    if (gyeokguk && hanjaStems.includes(gyeokguk.stem)) return gyeokguk.stem;
    return isValidSexagenaryPillar(monthPillar) ? monthPillar : "\u2014";
  }
  function calculateSamjae(birthBranch, year) {
    const group = samjaeGroups.find((item) => item.birth.includes(birthBranch));
    if (!group) return { years: [], status: "none" };
    const branchIndex = (y) => ((y - 4) % 12 + 12) % 12;
    const currentIndex = group.years.indexOf(hanjaBranches[branchIndex(year)]);
    let startYear = currentIndex >= 0 ? year - currentIndex : year;
    if (currentIndex < 0) {
      for (let offset = 1; offset <= 12; offset++) if (hanjaBranches[branchIndex(year + offset)] === group.years[0]) {
        startYear = year + offset;
        break;
      }
    }
    const years = [startYear, startYear + 1, startYear + 2], index = year - startYear;
    return { years, status: index >= 0 && index < 3 ? ["entering", "pressing", "exiting"][index] : "none" };
  }
  function localWallToKstFields(year, month, day, hour, minute, timezone) {
    const wall = Date.UTC(year, month - 1, day, hour, minute);
    const offsetAt = (instant2) => {
      const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(instant2)).filter((p) => p.type !== "literal").map((p) => [p.type, Number(p.value)]));
      return Math.round((Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute) - instant2) / 6e4);
    };
    let instant = wall - offsetAt(wall) * 6e4;
    for (let i = 0; i < 2; i++) instant = wall - offsetAt(instant) * 6e4;
    const kstWall = new Date(instant + 540 * 6e4);
    return [kstWall.getUTCFullYear(), kstWall.getUTCMonth() + 1, kstWall.getUTCDate(), kstWall.getUTCHours(), kstWall.getUTCMinutes()];
  }
  function calculateSaju(input) {
    let [year, month, day] = input.birthISO.split("-").map(Number);
    const [hour, minute] = input.timeKnown ? input.time.split(":").map(Number) : [12, 0];
    const lunar = input.calendar !== "\uC591\uB825";
    const lunarSolar = lunar ? (0, import_manseryeok.lunarToSolar)(year, month, day, input.calendar === "\uC74C\uB825 \uC724\uB2EC") : null;
    if (lunarSolar) [year, month, day] = [lunarSolar.year, lunarSolar.month, lunarSolar.day];
    const place = getBirthPlace(input.birthPlace);
    const [calcYear, calcMonth, calcDay, calcHour, calcMinute] = localWallToKstFields(year, month, day, hour, minute, place.timezone);
    const result = (0, import_manseryeok.calculateFourPillars)({
      year: calcYear,
      month: calcMonth,
      day: calcDay,
      hour: calcHour,
      minute: calcMinute,
      isLunar: false,
      trueSolarTime: { longitude: place.longitude, applyEquationOfTime: true, applyHistoricalDst: false },
      isLeapMonth: false,
      gender: input.gender === "\uB0A8\uC790" ? "male" : input.gender === "\uC5EC\uC790" ? "female" : void 0,
      dayBoundary: "splitJasi"
    });
    const obj = result.toHanjaObject();
    const pillars = {
      year: obj.year.hanja,
      month: obj.month.hanja,
      day: obj.day.hanja,
      hour: input.timeKnown ? obj.hour.hanja : null
    };
    let timeCorrection = null;
    if (input.timeKnown) {
      const instantUTC = Date.UTC(calcYear, calcMonth - 1, calcDay, calcHour, calcMinute) - 540 * 6e4;
      const apparentMs = instantUTC + (place.longitude * 4 + (0, import_manseryeok.equationOfTimeMinutes)(instantUTC)) * 6e4;
      const apparent = new Date(apparentMs), solarTime = `${String(apparent.getUTCHours()).padStart(2, "0")}:${String(apparent.getUTCMinutes()).padStart(2, "0")}`;
      const periodId = hourPeriodIds[hanjaBranches.indexOf(pillars.hour[1])] || "jasi";
      timeCorrection = { input: input.time, solar: solarTime, periodId, changed: hourPeriodForTime(input.time) !== periodId };
    }
    if (Object.values(pillars).some((pillar) => pillar !== null && !isValidSexagenaryPillar(pillar))) throw new Error("Calculated pillar is not a valid sexagenary pair");
    const elements = { \uBAA9: 0, \uD654: 0, \uD1A0: 0, \uAE08: 0, \uC218: 0 };
    for (const name of ["year", "month", "day", ...input.timeKnown ? ["hour"] : []]) {
      const pillar = result[name];
      const stem = stemHangul[hanjaStems.indexOf(pillars[name][0])];
      const branch = branchHangul[hanjaBranches.indexOf(pillars[name][1])];
      elements[ELEMENT_LABELS[(0, import_manseryeok.getHeavenlyStemElement)(stem)]]++;
      elements[ELEMENT_LABELS[(0, import_manseryeok.getEarthlyBranchElement)(branch)]]++;
    }
    const dayMasterHanja = pillars.day[0];
    const dayMaster = stemHangul[hanjaStems.indexOf(dayMasterHanja)];
    const tenGods = Object.fromEntries(["year", "month", "day", "hour"].map((name) => [name, input.timeKnown ? result.tenGods?.[name] || null : name === "hour" ? null : result.tenGods?.[name] || null]));
    const monthBranch = pillars.month[1], hiddenStems = monthBranchHiddenStems[monthBranch] || [], visibleStems = [pillars.year[0], pillars.month[0], ...input.timeKnown && pillars.hour ? [pillars.hour[0]] : []], monthMainTenGod = hiddenStems[0] ? (0, import_manseryeok.getTenGod)(dayMaster, stemHangul[hanjaStems.indexOf(hiddenStems[0])]) : null, exposedHiddenStem = hiddenStems.find((stem) => visibleStems.includes(stem) && !["\uBE44\uACAC", "\uAC81\uC7AC"].includes((0, import_manseryeok.getTenGod)(dayMaster, stemHangul[hanjaStems.indexOf(stem)]))), gyeokgukStem = exposedHiddenStem || hiddenStems[0], gyeokgukTenGod = gyeokgukStem ? (0, import_manseryeok.getTenGod)(dayMaster, stemHangul[hanjaStems.indexOf(gyeokgukStem)]) : null, gyeokguk = { tenGod: gyeokgukTenGod, stem: gyeokgukStem, branch: monthBranch, basis: exposedHiddenStem ? "exposedHiddenStem" : "monthBranchMain", special: monthMainTenGod === "\uBE44\uACAC" ? "geonrok" : monthMainTenGod === "\uAC81\uC7AC" ? "yangin" : null };
    const birthYear = Number(input.birthISO.slice(0, 4)), now = /* @__PURE__ */ new Date(), localYear = now.getFullYear(), currentYear = getCurrentSajuYear(now), age = Math.max(0, localYear - birthYear - (now.getMonth() + 1 < month || now.getMonth() + 1 === month && now.getDate() < day ? 1 : 0));
    const pillarHanja = (korean) => {
      const stem = stemHangul.indexOf(korean[0]), branch = branchHangul.indexOf(korean[1]);
      return `${hanjaStems[stem]}${hanjaBranches[branch]}`;
    };
    const luckPillarItems = result.luckPillars?.pillars.map((item) => ({ ...item, hanja: pillarHanja(item.korean), tenGod: (0, import_manseryeok.getTenGod)(dayMaster, item.pillar.heavenlyStem) })) || [], currentLuckPillar = result.luckPillars?.pillars.find((item, index, all) => age >= item.age && (index === all.length - 1 || age < all[index + 1].age)) || null, luckPillars = result.luckPillars ? { ...result.luckPillars, pillars: luckPillarItems, current: luckPillarItems.find((item) => item.age === currentLuckPillar?.age) || null } : null;
    const yearStemIndex = (y) => ((y - 4) % 10 + 10) % 10, yearBranchIndex = (y) => ((y - 4) % 12 + 12) % 12;
    const yearly = Array.from({ length: 5 }, (_, i) => {
      const year2 = currentYear + i, stem = hanjaStems[yearStemIndex(year2)], branch = hanjaBranches[yearBranchIndex(year2)], element = (0, import_manseryeok.getHeavenlyStemElement)(stemHangul[yearStemIndex(year2)]), relation2 = (0, import_manseryeok.getTenGod)(dayMaster, stemHangul[yearStemIndex(year2)]);
      return { year: year2, pillar: `${stem}${branch}`, tenGod: relation2, element };
    });
    const samjae = calculateSamjae(pillars.year[1], currentYear);
    const branchInteractions = getBranchInteractions(pillars, luckPillars?.current?.hanja, yearly[0]?.pillar);
    const starsMap = { nobleman: { \u7532: ["\u4E11", "\u672A"], \u620A: ["\u4E11", "\u672A"], \u5E9A: ["\u4E11", "\u672A"], \u4E59: ["\u5B50", "\u7533"], \u5DF1: ["\u5B50", "\u7533"], \u4E19: ["\u4EA5", "\u9149"], \u4E01: ["\u4EA5", "\u9149"], \u8F9B: ["\u5BC5", "\u5348"], \u58EC: ["\u536F", "\u5DF3"], \u7678: ["\u536F", "\u5DF3"] }, peach: { \u7533: "\u9149", \u5B50: "\u9149", \u8FB0: "\u9149", \u5BC5: "\u536F", \u5348: "\u536F", \u620C: "\u536F", \u5DF3: "\u5348", \u9149: "\u5348", \u4E11: "\u5348", \u4EA5: "\u5B50", \u536F: "\u5B50", \u672A: "\u5B50" }, travel: { \u7533: "\u5BC5", \u5B50: "\u5BC5", \u8FB0: "\u5BC5", \u5BC5: "\u7533", \u5348: "\u7533", \u620C: "\u7533", \u5DF3: "\u4EA5", \u9149: "\u4EA5", \u4E11: "\u4EA5", \u4EA5: "\u5DF3", \u536F: "\u5DF3", \u672A: "\u5DF3" }, canopy: { \u7533: "\u8FB0", \u5B50: "\u8FB0", \u8FB0: "\u8FB0", \u5BC5: "\u620C", \u5348: "\u620C", \u620C: "\u620C", \u5DF3: "\u4E11", \u9149: "\u4E11", \u4E11: "\u4E11", \u4EA5: "\u672A", \u536F: "\u672A", \u672A: "\u672A" } };
    const chartBranches = Object.entries(pillars).filter(([key, value]) => value && (key !== "hour" || input.timeKnown)).map(([key, value]) => ({ pillar: key, branch: value[1] }));
    const starTargets = { nobleman: starsMap.nobleman[dayMasterHanja], peach: [.../* @__PURE__ */ new Set([starsMap.peach[pillars.year[1]], starsMap.peach[pillars.day[1]]])], travel: [.../* @__PURE__ */ new Set([starsMap.travel[pillars.year[1]], starsMap.travel[pillars.day[1]]])], canopy: [.../* @__PURE__ */ new Set([starsMap.canopy[pillars.year[1]], starsMap.canopy[pillars.day[1]]])] };
    const stars = Object.entries(starTargets).map(([key, targets]) => {
      const list = Array.isArray(targets) ? targets : [targets];
      const matches = chartBranches.filter((item) => list.includes(item.branch));
      return { key, targets: list, has: matches.length > 0, matches };
    });
    const favorableElement = Object.keys(elements).reduce((best, key) => elements[key] < elements[best] ? key : best, Object.keys(elements)[0]);
    const favorableInfo = { \uBAA9: { color: "\uCD08\uB85D\uC0C9", direction: "\uB3D9\uCABD", number: "3\xB78", tip: "\uC0C8\uB85C\uC6B4 \uBC30\uC6C0\uC744 \uC9E7\uAC8C \uC2DC\uC791\uD558\uACE0 \uACC4\uD68D\uC744 \uD55C \uB2E8\uACC4\uC529 \uD0A4\uC6CC \uBCF4\uC138\uC694." }, \uD654: { color: "\uBE68\uAC15\xB7\uC8FC\uD669", direction: "\uB0A8\uCABD", number: "2\xB77", tip: "\uD587\uBE5B\uACFC \uAC00\uBCBC\uC6B4 \uC6C0\uC9C1\uC784\uC744 \uB354\uD558\uACE0 \uB530\uB73B\uD55C \uB300\uD654\uB97C \uB098\uB220 \uBCF4\uC138\uC694." }, \uD1A0: { color: "\uB178\uB791\xB7\uBCA0\uC774\uC9C0", direction: "\uC911\uC559\xB7\uB0A8\uC11C\uCABD", number: "5\xB710", tip: "\uC0DD\uD65C \uACF5\uAC04\uACFC \uC77C\uC815\uC744 \uC815\uB3C8\uD558\uACE0 \uAFB8\uC900\uD55C \uB8E8\uD2F4\uC744 \uB9CC\uB4E4\uC5B4 \uBCF4\uC138\uC694." }, \uAE08: { color: "\uD770\uC0C9\xB7\uD68C\uC0C9", direction: "\uC11C\uCABD", number: "4\xB79", tip: "\uBB3C\uAC74\uACFC \uD560 \uC77C\uC744 \uC815\uB9AC\uD574 \uC6B0\uC120\uC21C\uC704\uB97C \uAC04\uACB0\uD558\uAC8C \uC138\uC6CC \uBCF4\uC138\uC694." }, \uC218: { color: "\uAC80\uC815\xB7\uB0A8\uC0C9", direction: "\uBD81\uCABD", number: "1\xB76", tip: "\uC7A0\uAE50 \uBA48\uCDB0 \uC0DD\uAC01\uC744 \uAE30\uB85D\uD558\uACE0 \uD734\uC2DD\uACFC \uC218\uBD84\uC744 \uCC59\uACA8 \uBCF4\uC138\uC694." } }[favorableElement];
    return { pillars, elements, dayMaster: { hanja: dayMasterHanja, hangul: dayMaster }, lunarSolar, tenGods, gyeokguk, luckPillars, yearly, samjae, stars, favorableElement, favorableInfo, timeCorrection, currentYear, branchInteractions, age };
  }
  function compareSaju(firstInput, secondInput) {
    const first = calculateSaju(firstInput);
    const second = calculateSaju(secondInput);
    const elementOf = (hanja) => (0, import_manseryeok.getHeavenlyStemElement)(stemHangul[hanjaStems.indexOf(hanja)]);
    const a = elementOf(first.dayMaster.hanja);
    const b = elementOf(second.dayMaster.hanja);
    const generates = { \uBAA9: "\uD654", \uD654: "\uD1A0", \uD1A0: "\uAE08", \uAE08: "\uC218", \uC218: "\uBAA9" };
    const controls = { \uBAA9: "\uD1A0", \uD1A0: "\uC218", \uC218: "\uD654", \uD654: "\uAE08", \uAE08: "\uBAA9" };
    let relation2;
    if (a === b) relation2 = "\uAC19\uC740 \uC624\uD589";
    else if (generates[a] === b) relation2 = "\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC758 \uC77C\uAC04\uC774 \uC0C1\uB300\uBC29\uC758 \uC77C\uAC04\uC744 \uC0DD\uD568";
    else if (generates[b] === a) relation2 = "\uC0C1\uB300\uBC29\uC758 \uC77C\uAC04\uC774 \uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC758 \uC77C\uAC04\uC744 \uC0DD\uD568";
    else if (controls[a] === b) relation2 = "\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC758 \uC77C\uAC04\uC774 \uC0C1\uB300\uBC29\uC758 \uC77C\uAC04\uC744 \uADF9\uD568";
    else relation2 = "\uC0C1\uB300\uBC29\uC758 \uC77C\uAC04\uC774 \uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC758 \uC77C\uAC04\uC744 \uADF9\uD568";
    return { first, second, dayMasterElements: [a, b], relation: relation2 };
  }
  function solarTermKst(year, index) {
    return new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).format((0, import_manseryeok.getSolarTerm)(year, index).date);
  }
  function getTerm(year, index) {
    return (0, import_manseryeok.getSolarTerm)(year, index);
  }

  // src/interpretation.js
  var STEMS = {
    \u7532: { nature: "\uACE7\uAC8C \uC790\uB77C\uB294 \uD070 \uB098\uBB34\uCC98\uB7FC \uC6D0\uCE59\uACFC \uC131\uC7A5 \uC695\uAD6C\uAC00 \uB69C\uB837\uD569\uB2C8\uB2E4.", strength: "\uBAA9\uD45C\uB97C \uC138\uC6B0\uACE0 \uAFB8\uC900\uD788 \uBC00\uC5B4\uBD99\uC774\uB294 \uD798, \uC0AC\uB78C\uC744 \uC774\uB044\uB294 \uCC45\uC784\uAC10\uC774 \uC7A5\uC810\uC785\uB2C8\uB2E4.", care: "\uC18D\uB3C4\uB97C \uB2A6\uCD94\uAC70\uB098 \uB2E4\uB978 \uC758\uACAC\uC744 \uB4E3\uB294 \uC77C\uC744 \uB2F5\uB2F5\uD574\uD560 \uC218 \uC788\uC5B4, \uACC4\uD68D\uC744 \uC791\uC740 \uB2E8\uACC4\uB85C \uB098\uB204\uBA74 \uC720\uC5F0\uC131\uC774 \uC0B4\uC544\uB0A9\uB2C8\uB2E4." },
    \u4E59: { nature: "\uB369\uAD74\uACFC \uD654\uCD08\uCC98\uB7FC \uC8FC\uBCC0\uC744 \uC0B4\uD53C\uBA70 \uC0C1\uD669\uC5D0 \uB9DE\uCDB0 \uAE38\uC744 \uCC3E\uC2B5\uB2C8\uB2E4.", strength: "\uC12C\uC138\uD55C \uAD00\uCC30\uB825\uACFC \uAD00\uACC4\uB97C \uBD80\uB4DC\uB7FD\uAC8C \uC787\uB294 \uAC10\uAC01\uC774 \uAC15\uC810\uC785\uB2C8\uB2E4.", care: "\uBC30\uB824\uD558\uB2E4\uAC00 \uC790\uC2E0\uC758 \uAE30\uC900\uC744 \uBBF8\uB8E8\uAE30 \uC26C\uC6B0\uB2C8 \uC911\uC694\uD55C \uC77C\uC5D0\uB294 \uC6D0\uD558\uB294 \uBC14\uB97C \uBA3C\uC800 \uB9D0\uD574 \uBCF4\uC138\uC694." },
    \u4E19: { nature: "\uD587\uBE5B\uCC98\uB7FC \uC0DD\uAC01\uACFC \uAC10\uC815\uC744 \uBC16\uC73C\uB85C \uB4DC\uB7EC\uB0B4\uBA70 \uC8FC\uBCC0\uC5D0 \uD65C\uAE30\uB97C \uC804\uD569\uB2C8\uB2E4.", strength: "\uC194\uC9C1\uD55C \uD45C\uD604\uB825\uACFC \uC2DC\uC791\uC744 \uB450\uB824\uC6CC\uD558\uC9C0 \uC54A\uB294 \uCD94\uC9C4\uB825\uC774 \uB3CB\uBCF4\uC785\uB2C8\uB2E4.", care: "\uC5F4\uC815\uC774 \uBE60\uB974\uAC8C \uB2EC\uC544\uC624\uB97C \uB54C\uB294 \uC77C\uC815\uACFC \uC9C0\uCD9C\uC5D0 \uC5EC\uC720\uB97C \uB0A8\uACA8\uB450\uBA74 \uAFB8\uC900\uD568\uC744 \uC9C0\uD0AC \uC218 \uC788\uC2B5\uB2C8\uB2E4." },
    \u4E01: { nature: "\uB4F1\uBD88\uCC98\uB7FC \uD55C\uACF3\uC744 \uC138\uC2EC\uD558\uAC8C \uBE44\uCD94\uBA70 \uAE4A\uC774 \uC0DD\uAC01\uD558\uACE0 \uC9D1\uC911\uD569\uB2C8\uB2E4.", strength: "\uB530\uB73B\uD55C \uACF5\uAC10\uACFC \uC12C\uC138\uD55C \uC9D1\uC911\uB825, \uC644\uC131\uB3C4\uB97C \uB192\uC774\uB294 \uAC10\uAC01\uC774 \uC7A5\uC810\uC785\uB2C8\uB2E4.", care: "\uB9C8\uC74C\uC5D0 \uB2F4\uC544 \uB454 \uACE0\uBBFC\uC744 \uD63C\uC790 \uC624\uB798 \uB04C \uC218 \uC788\uC73C\uB2C8 \uBBFF\uC744 \uB9CC\uD55C \uC0AC\uB78C\uACFC \uC77C\uCC0D \uB098\uB204\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4." },
    \u620A: { nature: "\uD070 \uC0B0\uCC98\uB7FC \uC911\uC2EC\uC744 \uC7A1\uACE0 \uBBFF\uC744 \uC218 \uC788\uB294 \uAE30\uBC18\uC744 \uB9CC\uB4DC\uB294 \uB370 \uD798\uC744 \uC501\uB2C8\uB2E4.", strength: "\uCC45\uC784\uAC10\uACFC \uC548\uC815\uAC10, \uC5EC\uB7EC \uC0AC\uB78C\uC758 \uC77C\uC744 \uC815\uB9AC\uD558\uB294 \uB2A5\uB825\uC774 \uB3CB\uBCF4\uC785\uB2C8\uB2E4.", care: "\uD55C\uBC88 \uC815\uD55C \uBC29\uC2DD\uC744 \uC624\uB798 \uACE0\uC218\uD560 \uC218 \uC788\uC5B4 \uC791\uC740 \uC2E4\uD5D8\uC744 \uC8FC\uAE30\uC801\uC73C\uB85C \uD574\uBCF4\uBA74 \uBCC0\uD654\uC5D0 \uC720\uC5F0\uD574\uC9D1\uB2C8\uB2E4." },
    \u5DF1: { nature: "\uAE30\uB984\uC9C4 \uBC2D\uCC98\uB7FC \uB2E4\uC591\uD55C \uAC00\uB2A5\uC131\uC744 \uC0B4\uD53C\uACE0 \uC2E4\uC6A9\uC801\uC778 \uD574\uBC95\uC744 \uCC3E\uC2B5\uB2C8\uB2E4.", strength: "\uD604\uC2E4 \uAC10\uAC01\uACFC \uC138\uBC00\uD55C \uAD00\uB9AC \uB2A5\uB825, \uC8FC\uBCC0\uC744 \uCC59\uAE30\uB294 \uAFB8\uC900\uD568\uC774 \uAC15\uC810\uC785\uB2C8\uB2E4.", care: "\uAC71\uC815\uC774 \uB9CE\uC544 \uACB0\uC815\uC744 \uBBF8\uB8E8\uAE30 \uC26C\uC6B0\uB2C8 \uC120\uD0DD \uAE30\uC900\uACFC \uB9C8\uAC10 \uC2DC\uC810\uC744 \uBBF8\uB9AC \uC815\uD574 \uBCF4\uC138\uC694." },
    \u5E9A: { nature: "\uB2E8\uB2E8\uD55C \uAE08\uC18D\uCC98\uB7FC \uAE30\uC900\uC774 \uBD84\uBA85\uD558\uACE0 \uACB0\uB2E8\uC774 \uD544\uC694\uD55C \uC21C\uAC04\uC5D0 \uAC15\uD569\uB2C8\uB2E4.", strength: "\uD310\uB2E8\uB825\uACFC \uC2E4\uD589\uB825, \uBCF5\uC7A1\uD55C \uBB38\uC81C\uB97C \uBA85\uB8CC\uD558\uAC8C \uC815\uB9AC\uD558\uB294 \uD798\uC774 \uC788\uC2B5\uB2C8\uB2E4.", care: "\uBD84\uBA85\uD568\uC774 \uB54C\uB85C\uB294 \uB2E8\uD638\uD568\uC73C\uB85C \uC804\uB2EC\uB420 \uC218 \uC788\uC5B4 \uACB0\uB860\uC5D0 \uC55E\uC11C \uC0C1\uB300\uC758 \uC758\uB3C4\uB97C \uD655\uC778\uD558\uBA74 \uC88B\uC2B5\uB2C8\uB2E4." },
    \u8F9B: { nature: "\uC815\uAD50\uD558\uAC8C \uB2E4\uB4EC\uC740 \uBCF4\uC11D\uCC98\uB7FC \uC138\uBD80\uC640 \uD488\uC9C8\uC744 \uC911\uC694\uD558\uAC8C \uC5EC\uAE41\uB2C8\uB2E4.", strength: "\uBD84\uC11D\uB825\uACFC \uBBF8\uC801 \uAC10\uAC01, \uC791\uC740 \uCC28\uC774\uB97C \uC54C\uC544\uBCF4\uB294 \uC138\uC2EC\uD568\uC774 \uC7A5\uC810\uC785\uB2C8\uB2E4.", care: "\uC644\uC131\uB3C4\uB97C \uB192\uC774\uB824\uB2E4 \uC2A4\uC2A4\uB85C\uC5D0\uAC8C \uC5C4\uACA9\uD574\uC9C8 \uC218 \uC788\uC73C\uB2C8 \uCDA9\uBD84\uD788 \uC88B\uC740 \uC2DC\uC810\uC5D0 \uB9C8\uBB34\uB9AC\uD558\uB294 \uC5F0\uC2B5\uC774 \uC720\uC775\uD569\uB2C8\uB2E4." },
    \u58EC: { nature: "\uD070 \uAC15\uBB3C\uCC98\uB7FC \uB113\uC740 \uC2DC\uC57C\uB85C \uC815\uBCF4\uB97C \uBAA8\uC73C\uACE0 \uD750\uB984\uC744 \uC77D\uC2B5\uB2C8\uB2E4.", strength: "\uC801\uC751\uB825\uACFC \uD638\uAE30\uC2EC, \uC5EC\uB7EC \uC120\uD0DD\uC9C0\uB97C \uC5F0\uACB0\uD558\uB294 \uC720\uC5F0\uD55C \uC0AC\uACE0\uAC00 \uB3CB\uBCF4\uC785\uB2C8\uB2E4.", care: "\uAC00\uB2A5\uC131\uC744 \uB9CE\uC774 \uC5F4\uC5B4\uB450\uB2E4 \uCD08\uC810\uC774 \uD750\uB824\uC9C8 \uC218 \uC788\uC5B4 \uC774\uBC88 \uC8FC\uC758 \uC6B0\uC120\uC21C\uC704\uB97C \uD55C\uB450 \uAC00\uC9C0\uB85C \uC881\uD600 \uBCF4\uC138\uC694." },
    \u7678: { nature: "\uC774\uC2AC\uACFC \uC0D8\uBB3C\uCC98\uB7FC \uC791\uC740 \uBCC0\uD654\uB97C \uBBFC\uAC10\uD558\uAC8C \uAC10\uC9C0\uD558\uACE0 \uAE4A\uC774 \uC219\uACE0\uD569\uB2C8\uB2E4.", strength: "\uC9C1\uAD00\uACFC \uAD00\uCC30\uB825, \uC870\uC6A9\uD788 \uC313\uC544 \uC62C\uB9AC\uB294 \uAFB8\uC900\uD568\uC774 \uAC15\uC810\uC785\uB2C8\uB2E4.", care: "\uC0DD\uAC01\uC774 \uB9CE\uC544 \uD63C\uC790 \uACE0\uB9BD\uB420 \uC218 \uC788\uC73C\uB2C8 \uC9E7\uC740 \uC0B0\uCC45\uC774\uB098 \uB300\uD654\uB85C \uB9C8\uC74C\uC744 \uD658\uAE30\uD558\uB294 \uAC83\uC774 \uC88B\uC2B5\uB2C8\uB2E4." }
  };
  var BRANCHES = {
    \u4EA5: "\u4EA5\uC758 \uB113\uC740 \uAC10\uC218\uC131\uACFC \uD0D0\uC0C9 \uC131\uD5A5\uC774 \uB354\uD574\uC838, \uC775\uC219\uD55C \uB2F5 \uBC16\uC5D0\uC11C \uAE30\uD68C\uB97C \uCC3E\uC73C\uB824\uB294 \uBA74\uC774 \uC788\uC2B5\uB2C8\uB2E4.",
    \u5B50: "\u5B50\uC758 \uBE60\uB978 \uC815\uBCF4 \uAC10\uAC01\uACFC \uC2E0\uC911\uD568\uC774 \uD568\uAED8\uD574, \uBA3C\uC800 \uAD00\uCC30\uD55C \uB4A4 \uC801\uC808\uD55C \uB54C \uC6C0\uC9C1\uC774\uB294 \uACBD\uD5A5\uC774 \uC788\uC2B5\uB2C8\uB2E4.",
    \u4E11: "\u4E11\uC758 \uD604\uC2E4\uC131\uACFC \uC778\uB0B4\uAC00 \uB354\uD574\uC838, \uC5F4\uC815\uC744 \uAD6C\uCCB4\uC801\uC778 \uACB0\uACFC\uB85C \uC62E\uAE38 \uB54C \uD798\uC744 \uBC1C\uD718\uD569\uB2C8\uB2E4.",
    \u5BC5: "\u5BC5\uC758 \uAC1C\uCC99\uC131\uACFC \uC0DD\uB3D9\uAC10\uC774 \uC9D1\uC911\uB825\uC5D0 \uCD94\uC9C4\uB825\uC744 \uBCF4\uD0DC, \uC0C8 \uACC4\uD68D\uC744 \uC2DC\uC791\uD558\uB294 \uB370 \uC6A9\uAE30\uB97C \uC90D\uB2C8\uB2E4.",
    \u536F: "\u536F\uC758 \uAD00\uACC4 \uAC10\uAC01\uC774 \uB2E8\uB2E8\uD55C \uC911\uC2EC\uACFC \uB9CC\uB098, \uC2E0\uB8B0\uB97C \uBC14\uD0D5\uC73C\uB85C \uD611\uC5C5\uC744 \uD0A4\uC6CC\uAC00\uB294 \uC131\uD5A5\uC774 \uC788\uC2B5\uB2C8\uB2E4.",
    \u8FB0: "\u8FB0\uC758 \uD3EC\uC6A9\uB825\uACFC \uBCC0\uD654\uC131\uC774 \uC2E4\uC6A9\uC801\uC778 \uAC10\uAC01\uC744 \uBCF4\uC644\uD574, \uC5EC\uB7EC \uC774\uD574\uAD00\uACC4\uB97C \uC870\uC728\uD558\uB294 \uB370 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4.",
    \u5DF3: "\u5DF3\uC758 \uBE60\uB978 \uD310\uB2E8\uACFC \uD45C\uD604\uB825\uC774 \uACB0\uB2E8\uB825\uC5D0 \uB354\uD574\uC838, \uBCC0\uD654\uAC00 \uC788\uB294 \uC0C1\uD669\uC5D0\uC11C \uC9D1\uC911\uD558\uAE30 \uC27D\uC2B5\uB2C8\uB2E4.",
    \u5348: "\u5348\uC758 \uB530\uB73B\uD568\uACFC \uD45C\uD604\uC131\uC774 \uC12C\uC138\uD55C \uAE30\uC900\uC5D0 \uD65C\uAE30\uB97C \uB354\uD574, \uC790\uC2E0\uC758 \uACB0\uACFC\uBB3C\uC744 \uB4DC\uB7EC\uB0BC \uB54C \uB9E4\uB825\uC774 \uB0A9\uB2C8\uB2E4.",
    \u672A: "\u672A\uC758 \uBC30\uB824\uC640 \uC870\uC728 \uC131\uD5A5\uC774 \uB113\uC740 \uC2DC\uC57C\uC640 \uB9CC\uB098, \uC0AC\uB78C\uACFC \uC790\uC6D0\uC744 \uC5F0\uACB0\uD558\uB294 \uB2A5\uB825\uC774 \uC0B4\uC544\uB0A9\uB2C8\uB2E4.",
    \u7533: "\u7533\uC758 \uBD84\uC11D\uB825\uACFC \uAE30\uBBFC\uD568\uC774 \uC9C1\uAD00\uC744 \uAD6C\uCCB4\uC801\uC778 \uD310\uB2E8\uC73C\uB85C \uC62E\uAE30\uB294 \uB370 \uD798\uC744 \uBCF4\uD0ED\uB2C8\uB2E4.",
    \u9149: "\u9149\uC758 \uC815\uB3C8\uB41C \uAE30\uC900\uC774 \uC131\uC7A5 \uC695\uAD6C\uB97C \uB2E4\uB4EC\uC5B4, \uACB0\uACFC\uBB3C\uC758 \uC644\uC131\uB3C4\uB97C \uB192\uC774\uB824\uB294 \uBA74\uC774 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.",
    \u620C: "\u620C\uC758 \uCC45\uC784\uAC10\uACFC \uC758\uB9AC\uAC00 \uC720\uC5F0\uD55C \uAC10\uAC01\uC5D0 \uB354\uD574\uC838, \uB9E1\uC740 \uAD00\uACC4\uC640 \uC77C\uC744 \uC624\uB798 \uC9C0\uD0A4\uB824\uB294 \uC131\uD5A5\uC774 \uC788\uC2B5\uB2C8\uB2E4."
  };
  var ELEMENT_TIPS = {
    \uBAA9: "\uC0C8\uB85C\uC6B4 \uBC30\uC6C0\uC774\uB098 \uAC00\uBCBC\uC6B4 \uC0B0\uCC45\uCC98\uB7FC \uBAB8\uACFC \uC0DD\uAC01\uC744 \uC870\uAE08\uC529 \uC6C0\uC9C1\uC774\uB294 \uD65C\uB3D9\uC744 \uB354\uD574 \uBCF4\uC138\uC694. \uCD08\uB85D \uACC4\uC5F4 \uC18C\uD488\uC740 \uAE30\uBD84 \uC804\uD658\uC6A9\uC73C\uB85C \uD65C\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    \uD654: "\uD587\uBE5B\uC744 \uCB10\uBA70 \uC9E7\uAC8C \uAC77\uACE0 \uBC18\uAC00\uC6B4 \uC0AC\uB78C\uACFC \uB530\uB73B\uD55C \uB300\uD654\uB97C \uB098\uB220 \uBCF4\uC138\uC694. \uBD89\uC740\uC0C9\uC774\uB098 \uB530\uB73B\uD55C \uC0C9\uC740 \uCDE8\uD5A5\uC5D0 \uB9DE\uC744 \uB54C \uC18C\uD488\uC73C\uB85C \uAC00\uBCCD\uAC8C \uACC1\uB4E4\uC5EC\uB3C4 \uC88B\uC2B5\uB2C8\uB2E4.",
    \uD1A0: "\uC2DD\uC0AC\xB7\uC218\uBA74 \uC2DC\uAC04\uC744 \uC77C\uC815\uD558\uAC8C \uD558\uACE0 \uD560 \uC77C\uC744 \uC791\uC740 \uB2E8\uC704\uB85C \uC815\uB9AC\uD574 \uBCF4\uC138\uC694. \uBCA0\uC774\uC9C0\uB098 \uD669\uD1A0\uC0C9 \uACC4\uC5F4\uC740 \uCC28\uBD84\uD55C \uBD84\uC704\uAE30\uB97C \uB9CC\uB4DC\uB294 \uB370 \uD65C\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    \uAE08: "\uC8FC\uBCC0\uC744 \uC815\uB3C8\uD558\uACE0 \uD574\uC57C \uD560 \uC77C\uACFC \uBBF8\uB8F0 \uC77C\uC744 \uAD6C\uBD84\uD574 \uBCF4\uC138\uC694. \uD770\uC0C9\xB7\uD68C\uC0C9 \uACC4\uC5F4\uC758 \uB2E8\uC815\uD55C \uC18C\uD488\uCC98\uB7FC \uB2E8\uC21C\uD55C \uD658\uACBD\uC774 \uC9D1\uC911\uC5D0 \uB3C4\uC6C0 \uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    \uC218: "\uC77C\uC815 \uC0AC\uC774\uC5D0 \uC5EC\uC720\uB97C \uB450\uACE0 \uBB3C\uC744 \uCDA9\uBD84\uD788 \uB9C8\uC2DC\uBA70 \uC7A0\uAE50 \uC26C\uC5B4 \uAC00\uC138\uC694. \uAC80\uC740\uC0C9\xB7\uC9D9\uC740 \uB0A8\uC0C9 \uACC4\uC5F4\uC740 \uC6D0\uD560 \uB54C \uCC28\uBD84\uD55C \uBD84\uC704\uAE30\uC758 \uC18C\uD488\uC73C\uB85C \uD65C\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."
  };
  var ELEMENT_FOR_STEM = { \u7532: "\uBAA9", \u4E59: "\uBAA9", \u4E19: "\uD654", \u4E01: "\uD654", \u620A: "\uD1A0", \u5DF1: "\uD1A0", \u5E9A: "\uAE08", \u8F9B: "\uAE08", \u58EC: "\uC218", \u7678: "\uC218" };
  var BRANCH_HANJA = ["\u5B50", "\u4E11", "\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5"];
  var BRANCH_ELEMENTS = ["\uC218", "\uD1A0", "\uBAA9", "\uBAA9", "\uD1A0", "\uD654", "\uD654", "\uD1A0", "\uAE08", "\uAE08", "\uD1A0", "\uC218"];
  var BRANCH_ELEMENT = Object.fromEntries(BRANCH_HANJA.map((b, i) => [b, BRANCH_ELEMENTS[i]]));
  var GENERATES = { \uBAA9: "\uD654", \uD654: "\uD1A0", \uD1A0: "\uAE08", \uAE08: "\uC218", \uC218: "\uBAA9" };
  var CONTROLS = { \uBAA9: "\uD1A0", \uD1A0: "\uC218", \uC218: "\uD654", \uD654: "\uAE08", \uAE08: "\uBAA9" };
  var ELEMENT_NAMES = ["\uBAA9", "\uD654", "\uD1A0", "\uAE08", "\uC218"];
  function deriveYearPillar(year, month, day) {
    return calculateSaju({ birthISO: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`, calendar: "\uC591\uB825", time: "12:00", timeKnown: true }).pillars.year;
  }
  function relation(a, b) {
    if (a === b) return "\uAC19\uC740";
    if (GENERATES[a] === b) return "\uC0DD\uD558\uB294";
    if (GENERATES[b] === a) return "\uC0DD\uC744 \uBC1B\uB294";
    if (CONTROLS[a] === b) return "\uADF9\uD558\uB294";
    return "\uADF9\uC744 \uBC1B\uB294";
  }
  function interpretSaju(chart, now = /* @__PURE__ */ new Date()) {
    const pillars = chart.pillars;
    const dayStem = pillars.day[0], dayBranch = pillars.day[1];
    const stem = STEMS[dayStem] || STEMS.\u7532;
    const total = Object.values(chart.elements).reduce((sum, n) => sum + n, 0) || 6;
    const bars = ELEMENT_NAMES.map((name) => ({ name, count: chart.elements[name] || 0, percent: Math.round((chart.elements[name] || 0) * 100 / total) }));
    const max = Math.max(...bars.map((x) => x.count));
    const dominant = bars.filter((x) => x.count === max).map((x) => x.name);
    const missing = bars.filter((x) => x.count === 0).map((x) => x.name);
    const low = missing.length ? missing : bars.filter((x) => x.count === Math.min(...bars.map((y) => y.count))).map((x) => x.name);
    const dominantText = dominant.join("\xB7");
    const lowText = low.join("\xB7");
    const distributionSummary = `${dominantText} \uAE30\uC6B4\uC774 ${max}\uAC1C\uB85C \uAC00\uC7A5 \uB450\uB4DC\uB7EC\uC9C0\uACE0, ${missing.length ? `${lowText} \uAE30\uC6B4\uC740 \uBA85\uC2DD\uC5D0 \uBCF4\uC774\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4` : `${lowText} \uAE30\uC6B4\uC740 \uC0C1\uB300\uC801\uC73C\uB85C \uC801\uC2B5\uB2C8\uB2E4`}. ${ELEMENT_TIPS[low[0]]}`;
    const branchText = BRANCHES[dayBranch] || "";
    const yearPillar = pillars.year, monthPillar = pillars.month, hourPillar = pillars.hour;
    const cards = [
      { key: "personality", element: dominant[0], stem: dayStem, branch: dayBranch, month: monthPillar, tenGod: chart.tenGods?.month?.stem || "\uC77C\uAC04" },
      { key: "career", element: dominant[0], stem: dayStem, month: monthPillar, tenGod: chart.tenGods?.month?.stem || "\uC77C\uAC04" },
      { key: "romance", element: ELEMENT_FOR_STEM[dayStem], stem: dayStem, branch: dayBranch, day: pillars.day },
      { key: "health", element: low[0], low: low.slice(0, 2), hasHour: Boolean(hourPillar) }
    ];
    const kstParts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now).map((part) => [part.type, part.value]));
    const currentYear = getCurrentSajuYear(now);
    const currentYearPillar = chart.yearly?.find((item) => item.year === currentYear)?.pillar || deriveYearPillar(currentYear, Number(kstParts.month), Number(kstParts.day));
    const yearElement = ELEMENT_FOR_STEM[currentYearPillar[0]];
    const dayElement = ELEMENT_FOR_STEM[dayStem];
    const yearRelation = relation(yearElement, dayElement);
    const dayRelation = yearElement === dayElement ? `\uC77C\uAC04 ${dayStem}(${dayElement})${koreanParticle(dayStem, "\uACFC", "\uC640")} \uAC19\uC740 \uC624\uD589\uC73C\uB85C \uBD05\uB2C8\uB2E4.` : `\uC77C\uAC04 ${dayStem}(${dayElement})${koreanParticle(dayStem, "\uC744", "\uB97C")} ${yearRelation} \uAD00\uACC4\uB85C \uBD05\uB2C8\uB2E4.`;
    const currentAdvice = `${currentYear}\uB144 \uAC04\uC9C0 ${currentYearPillar}\uC758 \uCC9C\uAC04 \uC624\uD589(${yearElement})\uC740 ${dayRelation} ${yearElement === dayElement ? "\uBE44\uC2B7\uD55C \uAD00\uC2EC\uC0AC\uB97C \uAC00\uC9C4 \uC0AC\uB78C\uACFC \uD611\uB825\uD558\uB418 \uC5ED\uD560\uACFC \uACBD\uACC4\uB97C \uBD84\uBA85\uD788 \uC815\uD574 \uBCF4\uC138\uC694." : GENERATES[yearElement] === dayElement ? "\uBC30\uC6B0\uACE0 \uC9C0\uC6D0\uBC1B\uC744 \uAE30\uD68C\uB97C \uD65C\uC6A9\uD558\uB418 \uBC1B\uC740 \uB3C4\uC6C0\uC744 \uC2E4\uD589 \uACC4\uD68D\uC73C\uB85C \uC5F0\uACB0\uD574 \uBCF4\uC138\uC694." : GENERATES[dayElement] === yearElement ? "\uC0DD\uAC01\uACFC \uACB0\uACFC\uBB3C\uC744 \uB098\uB204\uAE30 \uC88B\uC740 \uB54C\uB85C \uC0BC\uACE0, \uBB34\uB9AC\uD55C \uD655\uC7A5\uBCF4\uB2E4 \uC791\uC740 \uC644\uB8CC \uACBD\uD5D8\uC744 \uC313\uC544 \uBCF4\uC138\uC694." : CONTROLS[yearElement] === dayElement ? "\uC678\uBD80 \uC694\uAD6C\uC5D0 \uD729\uC4F8\uB9AC\uC9C0 \uC54A\uB3C4\uB85D \uC6B0\uC120\uC21C\uC704\uC640 \uC77C\uC815\uC758 \uC5EC\uC720\uB97C \uBA3C\uC800 \uD655\uBCF4\uD558\uC138\uC694." : "\uC131\uACFC\uB098 \uC790\uC6D0\uC5D0 \uAD00\uD55C \uC81C\uC548\uC740 \uC870\uAC74\uC744 \uAF3C\uAF3C\uD788 \uBE44\uAD50\uD558\uACE0 \uAC10\uB2F9\uD560 \uBC94\uC704\uC5D0\uC11C \uC120\uD0DD\uD558\uC138\uC694."} ${hourPillar ? "\uC2DC\uC8FC\uAE4C\uC9C0 \uD3EC\uD568\uD55C \uC5EC\uB35F \uAE00\uC790\uB97C \uCC38\uACE0\uD574" : "\uC2DC\uAC04 \uBBF8\uC0C1\uC73C\uB85C \uC5EC\uC12F \uAE00\uC790\uB97C \uCC38\uACE0\uD574"} \uD55C \uBC88\uC5D0 \uD06C\uAC8C \uBC14\uAFB8\uAE30\uBCF4\uB2E4 \uAFB8\uC900\uD788 \uC774\uC5B4\uAC08 \uD55C \uAC00\uC9C0 \uD589\uB3D9\uC744 \uC815\uD574 \uBCF4\uC138\uC694.`;
    return {
      total,
      bars,
      dominant,
      low,
      distributionSummary,
      corePersonality: `${dayStem} \uC77C\uAC04\uC740 ${stem.nature} ${stem.strength} ${stem.care} \uC77C\uC8FC ${pillars.day}\uC758 ${branchText}`,
      cards,
      currentYear,
      currentYearPillar,
      currentAdvice
    };
  }

  // src/today-fortune.js
  var STEM_ELEMENT = { \u7532: "\uBAA9", \u4E59: "\uBAA9", \u4E19: "\uD654", \u4E01: "\uD654", \u620A: "\uD1A0", \u5DF1: "\uD1A0", \u5E9A: "\uAE08", \u8F9B: "\uAE08", \u58EC: "\uC218", \u7678: "\uC218" };
  var BRANCH_ELEMENT2 = { \u5B50: "\uC218", \u4E11: "\uD1A0", \u5BC5: "\uBAA9", \u536F: "\uBAA9", \u8FB0: "\uD1A0", \u5DF3: "\uD654", \u5348: "\uD654", \u672A: "\uD1A0", \u7533: "\uAE08", \u9149: "\uAE08", \u620C: "\uD1A0", \u4EA5: "\uC218" };
  var GENERATES2 = { \uBAA9: "\uD654", \uD654: "\uD1A0", \uD1A0: "\uAE08", \uAE08: "\uC218", \uC218: "\uBAA9" };
  var CONTROLS2 = { \uBAA9: "\uD1A0", \uD1A0: "\uC218", \uC218: "\uD654", \uD654: "\uAE08", \uAE08: "\uBAA9" };
  var COLORS = { \uBAA9: "\uCD08\uB85D\uC0C9", \uD654: "\uB530\uB73B\uD55C \uC8FC\uD669\uC0C9", \uD1A0: "\uBCA0\uC774\uC9C0\uC0C9", \uAE08: "\uD770\uC0C9", \uC218: "\uC9D9\uC740 \uB0A8\uC0C9" };
  var LUCKY_OBJECTS = { \uBAA9: "\uC791\uC740 \uD654\uBD84", \uD654: "\uC190\uC218\uAC74", \uD1A0: "\uBA54\uBAA8\uC7A5", \uAE08: "\uAE08\uC18D \uD39C", \uC218: "\uD140\uBE14\uB7EC" };
  var TIME_WINDOWS = ["\uC624\uC804 7~9\uC2DC", "\uC624\uC804 9~11\uC2DC", "\uC624\uC804 11\uC2DC~\uC624\uD6C4 1\uC2DC", "\uC624\uD6C4 1~3\uC2DC", "\uC624\uD6C4 3~5\uC2DC", "\uC624\uD6C4 5~7\uC2DC", "\uC624\uD6C4 7~9\uC2DC"];
  var WEEK_ACTIVITY = ["\uBC00\uB9B0 \uC5F0\uB77D\uC744 \uC815\uB9AC\uD558\uACE0 \uB2E4\uC74C \uC77C\uC815\uC744 \uAC00\uBCCD\uAC8C \uACC4\uD68D\uD574 \uBCF4\uC138\uC694.", "\uC911\uC694\uD55C \uBB38\uC11C\uB098 \uC9C0\uCD9C \uB0B4\uC5ED\uC744 \uCC28\uBD84\uD788 \uC810\uAC80\uD574 \uBCF4\uC138\uC694.", "\uC9E7\uC740 \uC0B0\uCC45\uC774\uB098 \uC2A4\uD2B8\uB808\uCE6D\uC73C\uB85C \uC0DD\uAC01\uC744 \uD658\uAE30\uD574 \uBCF4\uC138\uC694.", "\uBC30\uC6B0\uACE0 \uC2F6\uC5C8\uB358 \uB0B4\uC6A9\uC744 20\uBD84\uB9CC \uC9D1\uC911\uD574\uC11C \uC0B4\uD3B4\uBCF4\uC138\uC694.", "\uACE0\uB9C8\uC6E0\uB358 \uC0AC\uB78C\uC5D0\uAC8C \uC548\uBD80\uB97C \uC804\uD558\uACE0 \uB300\uD654\uB97C \uB098\uB220 \uBCF4\uC138\uC694."];
  function getLocalDate(date) {
    const year = date.getFullYear(), month = date.getMonth() + 1, day = date.getDate();
    return { year, month, day, iso: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}` };
  }
  function sumSeed(value) {
    return [...String(value)].reduce((sum, char) => sum + char.codePointAt(0), 0);
  }
  function clamp(value) {
    return Math.max(55, Math.min(97, value));
  }
  function elementRelation(from, to) {
    if (from === to) return "same";
    if (GENERATES2[from] === to) return "fromSupports";
    if (GENERATES2[to] === from) return "toSupports";
    if (CONTROLS2[from] === to) return "fromControls";
    return "toControls";
  }
  function relationText(relation2) {
    return { same: "\uC624\uB298\uC758 \uAE30\uC6B4\uC774 \uB098\uC758 \uC77C\uAC04\uACFC \uAC19\uC740 \uACB0\uC744 \uC774\uB8F9\uB2C8\uB2E4.", fromSupports: "\uC624\uB298\uC758 \uAE30\uC6B4\uC774 \uB098\uC758 \uC77C\uAC04\uC744 \uBD81\uB3CB\uC6B0\uB294 \uD750\uB984\uC785\uB2C8\uB2E4.", toSupports: "\uB098\uC758 \uAE30\uC6B4\uC774 \uC624\uB298\uC758 \uD750\uB984\uC744 \uC774\uB044\uB294 \uB0A0\uC785\uB2C8\uB2E4.", fromControls: "\uC678\uBD80 \uD750\uB984\uC774 \uAC15\uD558\uAC8C \uB290\uAEF4\uC9C8 \uC218 \uC788\uC5B4 \uC18D\uB3C4 \uC870\uC808\uC774 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4.", toControls: "\uB0B4 \uAE30\uC900\uC744 \uC138\uC6B0\uBA74 \uC8FC\uBCC0\uC758 \uBCC0\uD654\uB97C \uC798 \uB2E4\uB8F0 \uC218 \uC788\uC2B5\uB2C8\uB2E4." }[relation2];
  }
  function badge(score) {
    return `${"\u2605".repeat(Math.round(score / 20))}${"\u2606".repeat(5 - Math.round(score / 20))}`;
  }
  function buildTodayFortune(userChart, now = /* @__PURE__ */ new Date()) {
    const date = getLocalDate(now);
    const dayChart = calculateSaju({ birthISO: date.iso, calendar: "\uC591\uB825", time: "12:00", timeKnown: true });
    const dayPillar = dayChart.pillars.day;
    const dayStemElement = STEM_ELEMENT[dayPillar[0]];
    const dayBranchElement = BRANCH_ELEMENT2[dayPillar[1]];
    const userElement = STEM_ELEMENT[userChart.pillars.day[0]];
    const relation2 = elementRelation(dayStemElement, userElement);
    const values = Object.values(userChart.elements);
    const spread = Math.max(...values) - Math.min(...values);
    const base = clamp(69 + { same: 8, fromSupports: 12, toSupports: 7, fromControls: -3, toControls: 3 }[relation2] + Math.max(-5, 4 - spread) + sumSeed(date.iso + userChart.pillars.day) % 9);
    const metal = userChart.elements.\uAE08 || 0, water = userChart.elements.\uC218 || 0, wood = userChart.elements.\uBAA9 || 0;
    const scores = {
      money: clamp(base + (metal >= 2 ? 5 : metal === 0 ? -5 : 1) + (dayBranchElement === "\uAE08" ? 3 : 0)),
      people: clamp(base + { same: 4, fromSupports: 4, toSupports: 3, fromControls: -3, toControls: 1 }[relation2]),
      work: clamp(base + (wood >= 2 ? 4 : wood === 0 ? -2 : 1) + (dayStemElement === "\uBAA9" || dayStemElement === "\uD654" ? 3 : 0)),
      health: clamp(base + (water === 0 ? -5 : water >= 2 ? 3 : 0) + (userChart.pillars.hour ? 2 : 0))
    };
    const lowest = Object.entries(userChart.elements).filter(([, n]) => n === Math.min(...values)).map(([element]) => element);
    const colorElement = lowest.includes(dayStemElement) ? dayStemElement : lowest[0] || dayStemElement;
    const number = sumSeed(date.iso + dayPillar + userChart.dayMaster.hanja) % 9 + 1;
    const activity = WEEK_ACTIVITY[sumSeed(dayPillar + userChart.pillars.month) % WEEK_ACTIVITY.length];
    const timeWindow = TIME_WINDOWS[sumSeed(date.iso + userChart.pillars.year) % TIME_WINDOWS.length];
    const summary = { same: "\uC775\uC219\uD55C \uB9AC\uB4EC\uC744 \uC0B4\uB9AC\uBA74 \uC131\uACFC\uAC00 \uB098\uB294 \uD558\uB8E8\uC608\uC694.", fromSupports: "\uB3C4\uC6C0\uC744 \uC8FC\uACE0\uBC1B\uC73C\uBA70 \uAE30\uD68C\uB97C \uB113\uD788\uAE30 \uC88B\uC740 \uD558\uB8E8\uC608\uC694.", toSupports: "\uBA3C\uC800 \uC6C0\uC9C1\uC77C\uC218\uB85D \uD750\uB984\uC774 \uC0B4\uC544\uB098\uB294 \uD558\uB8E8\uC608\uC694.", fromControls: "\uC18D\uB3C4\uB97C \uC870\uC808\uD558\uACE0 \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uD558\uBA74 \uD3B8\uC548\uD55C \uD558\uB8E8\uC608\uC694.", toControls: "\uAE30\uC900\uC744 \uBD84\uBA85\uD788 \uC138\uC6B0\uBA74 \uBCC0\uD654\uB97C \uC798 \uD65C\uC6A9\uD560 \uC218 \uC788\uB294 \uD558\uB8E8\uC608\uC694." }[relation2];
    const overview = `\uC624\uB298\uC758 \uC77C\uC9C4\uC740 ${dayPillar}(${dayStemElement}\xB7${dayBranchElement})\uC774\uACE0, ${relationText(relation2)} \uC624\uC804\uC5D0\uB294 \uC911\uC694\uD55C \uC77C\uC744 \uC815\uB9AC\uD558\uACE0 \uC624\uD6C4\uC5D0\uB294 \uC8FC\uBCC0\uACFC \uC870\uC728\uD558\uBA74 \uBB34\uB9AC\uAC00 \uC801\uACA0\uC2B5\uB2C8\uB2E4. ${userChart.pillars.hour ? "\uC2DC\uC8FC\uAE4C\uC9C0 \uBC18\uC601\uD55C \uC5EC\uB35F \uAE00\uC790 \uAE30\uC900\uC73C\uB85C" : "\uD0DC\uC5B4\uB09C \uC2DC\uAC04\uC744 \uBAA8\uB974\uB294 \uACBD\uC6B0\uB77C \uC5EC\uC12F \uAE00\uC790 \uAE30\uC900\uC73C\uB85C"} \uC624\uB298\uC758 \uD750\uB984\uC744 \uC0B4\uD3B4\uBCF8 \uCC38\uACE0 \uC6B4\uC138\uC785\uB2C8\uB2E4.`;
    const finance = `\uAE08\uC804 \uD750\uB984\uC740 ${metal === 0 ? "\uCDA9\uB3D9\uAD6C\uB9E4\uBCF4\uB2E4 \uD544\uC694\uD55C \uC9C0\uCD9C\uC744 \uBA3C\uC800 \uAC00\uB824\uB0B4\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4." : metal >= 2 ? "\uAC00\uACA9\uACFC \uC870\uAC74\uC744 \uBE44\uAD50\uD558\uBA74 \uC54C\uB730\uD55C \uC120\uD0DD\uC744 \uD558\uAE30 \uC88B\uC2B5\uB2C8\uB2E4." : "\uC791\uC740 \uC9C0\uCD9C\uC744 \uAE30\uB85D\uD558\uBA74 \uC608\uC0B0\uC744 \uC9C0\uD0A4\uAE30 \uC218\uC6D4\uD569\uB2C8\uB2E4."} \uD070 \uACB0\uC81C\uB098 \uC57D\uC18D\uC740 \uD55C \uBC88 \uB354 \uD655\uC778\uD574 \uBCF4\uC138\uC694.`;
    const people = `\uC624\uB298\uC740 ${relation2 === "fromSupports" ? "\uBA3C\uC800 \uAC74\uB128 \uCE5C\uC808\uC774 \uC88B\uC740 \uB300\uD654\uB85C \uC774\uC5B4\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4." : relation2 === "fromControls" ? "\uC0C1\uB300\uC758 \uB9D0\uC5D0 \uBC14\uB85C \uBC18\uC751\uD558\uAE30\uBCF4\uB2E4 \uC758\uB3C4\uB97C \uD655\uC778\uD558\uBA74 \uC624\uD574\uB97C \uC904\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4." : "\uAC00\uBCBC\uC6B4 \uC548\uBD80\uC640 \uACBD\uCCAD\uC774 \uAD00\uACC4\uB97C \uD3B8\uC548\uD558\uAC8C \uB9CC\uB4ED\uB2C8\uB2E4."} \uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uACFC\uB294 \uC6D0\uD558\uB294 \uBC14\uB97C \uC194\uC9C1\uD558\uACE0 \uBD80\uB4DC\uB7FD\uAC8C \uB098\uB220 \uBCF4\uC138\uC694.`;
    const work = `${wood === 0 ? "\uC0C8 \uC77C\uC744 \uB298\uB9AC\uAE30\uBCF4\uB2E4 \uC9C4\uD589 \uC911\uC778 \uACFC\uC81C\uB97C \uB9C8\uBB34\uB9AC\uD558\uB294 \uB370 \uC9D1\uC911\uD574 \uBCF4\uC138\uC694." : wood >= 2 ? "\uC544\uC774\uB514\uC5B4\uB97C \uC81C\uC548\uD558\uAC70\uB098 \uC0C8\uB85C\uC6B4 \uBC29\uBC95\uC744 \uC2DC\uB3C4\uD558\uAE30 \uC88B\uC2B5\uB2C8\uB2E4." : "\uC6B0\uC120\uC21C\uC704\uB97C \uD55C\uB450 \uAC00\uC9C0\uB85C \uC881\uD788\uBA74 \uC9D1\uC911\uB825\uC774 \uC0B4\uC544\uB0A9\uB2C8\uB2E4."} \uC81C\uCD9C\xB7\uACF5\uC720 \uC804\uC5D0\uB294 \uC138\uBD80 \uB0B4\uC6A9\uC744 \uD55C \uBC88 \uB354 \uC810\uAC80\uD558\uBA74 \uC88B\uC2B5\uB2C8\uB2E4.`;
    const health = `\uCEE8\uB514\uC158\uC740 ${water === 0 ? "\uC218\uBD84\uACFC \uD734\uC2DD \uC2DC\uAC04\uC744 \uC758\uC2DD\uC801\uC73C\uB85C \uCC59\uAE38\uC218\uB85D \uC548\uC815\uB418\uAE30 \uC27D\uC2B5\uB2C8\uB2E4." : userChart.pillars.hour ? "\uD65C\uB3D9\uACFC \uD734\uC2DD\uC758 \uAC04\uACA9\uC744 \uC801\uC808\uD788 \uB450\uBA74 \uBB34\uB9AC \uC5C6\uC774 \uB9AC\uB4EC\uC744 \uC774\uC5B4\uAC08 \uC218 \uC788\uC2B5\uB2C8\uB2E4." : "\uC2DC\uAC04 \uC815\uBCF4 \uC5C6\uC774 \uBCF8 \uD750\uB984\uC774\uB2C8 \uBAB8\uC758 \uC2E0\uD638\uB97C \uC0B4\uD53C\uBA70 \uC77C\uC815\uC744 \uC5EC\uC720 \uC788\uAC8C \uC7A1\uC544 \uBCF4\uC138\uC694."} \uAC00\uBCBC\uC6B4 \uC2A4\uD2B8\uB808\uCE6D\uC774\uB098 \uC0B0\uCC45\uC73C\uB85C \uAE34\uC7A5\uC744 \uD480\uC5B4 \uBCF4\uC138\uC694.`;
    const advice2 = `\uC624\uB298\uC758 \uC77C\uC9C4 ${dayPillar}\uACFC \uC77C\uAC04 ${userChart.dayMaster.hanja}\uC758 \uAD00\uACC4\uB97C \uCC38\uACE0\uD574, \uD55C \uBC88\uC5D0 \uC5EC\uB7EC \uC77C\uC744 \uBC8C\uC774\uAE30\uBCF4\uB2E4 \uAC00\uC7A5 \uC911\uC694\uD55C \uD55C \uAC00\uC9C0\uB97C \uBA3C\uC800 \uB05D\uB0B4 \uBCF4\uC138\uC694. ${activity}`;
    return { date, dayPillar, dayStemElement, dayBranchElement, userElement, relation: relation2, score: base, summary, overview, categories: [{ key: "money", title: "\uC7AC\uBB3C\xB7\uAE08\uC804\uC6B4", score: scores.money, text: finance }, { key: "people", title: "\uB300\uC778\xB7\uC5F0\uC560\uC6B4", score: scores.people, text: people }, { key: "work", title: "\uC9C1\uC7A5\xB7\uD559\uC5C5\uC6B4", score: scores.work, text: work }, { key: "health", title: "\uAC74\uAC15\xB7\uCEE8\uB514\uC158", score: scores.health, text: health }], lucky: [{ label: "\uD589\uC6B4\uC758 \uC0C9", value: COLORS[colorElement] }, { label: "\uD589\uC6B4\uC758 \uC18C\uD488", value: LUCKY_OBJECTS[colorElement] }, { label: "\uD589\uC6B4\uC758 \uC22B\uC790", value: String(number) }, { label: "\uCD94\uCC9C \uC2DC\uAC04\uB300", value: timeWindow }], activity, advice: advice2, badge };
  }

  // src/tarot.js
  var tarotCards = [
    { name: "\uBC14\uBCF4 \uCE74\uB4DC \u2014 \uAC00\uBCBC\uC6B4 \uCCAB\uAC78\uC74C", symbol: "\u2600", keywords: ["#\uC2DC\uC791", "#\uD638\uAE30\uC2EC", "#\uAC00\uB2A5\uC131"], reading: "\uC0C8\uB85C\uC6B4 \uAE30\uD68C\uAC00 \uAC00\uAE4C\uC774 \uC788\uC9C0\uB9CC \uBAA8\uB4E0 \uC870\uAC74\uC774 \uAC16\uCDB0\uC9C0\uAE30\uB97C \uAE30\uB2E4\uB9B4 \uD544\uC694\uB294 \uC5C6\uC2B5\uB2C8\uB2E4. \uC624\uB298\uC740 \uC791\uC740 \uC2DC\uB3C4\uB97C \uD1B5\uD574 \uC790\uC2E0\uC5D0\uAC8C \uB9DE\uB294 \uBC29\uD5A5\uC744 \uD655\uC778\uD574 \uBCF4\uC138\uC694. \uC900\uBE44\uB418\uC9C0 \uC54A\uC740 \uC57D\uC18D\uC774\uB098 \uCDA9\uB3D9\uC801\uC778 \uACB0\uC815\uC740 \uD55C \uBC88 \uB354 \uC0B4\uD53C\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4. \uACBD\uD5D8 \uC790\uCCB4\uC5D0\uC11C \uB2E4\uC74C \uC120\uD0DD\uC758 \uD78C\uD2B8\uB97C \uC5BB\uC744 \uC218 \uC788\uC5B4\uC694.", fields: [{ title: "\uC5F0\uC560\xB7\uB300\uC778", text: "\uBA3C\uC800 \uAC00\uBCBC\uC6B4 \uC778\uC0AC\uB97C \uAC74\uB124\uBA74 \uC5B4\uC0C9\uD568\uC774 \uD480\uB9B4 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC0C1\uB300\uC758 \uC18D\uB3C4\uB3C4 \uC874\uC911\uD558\uBA70 \uCC9C\uCC9C\uD788 \uC54C\uC544\uAC00\uC138\uC694." }, { title: "\uC77C\xB7\uD559\uC5C5", text: "\uC0C8\uB85C\uC6B4 \uBC29\uC2DD\uC774\uB098 \uACFC\uC81C\uB97C \uC791\uC740 \uADDC\uBAA8\uB85C \uC2DC\uD5D8\uD574 \uBCF4\uC138\uC694. \uC2DC\uC791 \uC804\uC5D0 \uD544\uC694\uD55C \uC77C\uC815\uACFC \uC900\uBE44\uBB3C\uC744 \uD655\uC778\uD558\uBA74 \uC2E4\uC218\uB97C \uC904\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4." }, { title: "\uAE08\uC804\xB7\uC120\uD0DD", text: "\uC0C8\uB85C\uC6B4 \uC81C\uC548\uC740 \uD765\uBBF8\uB9CC\uC73C\uB85C \uACB0\uC815\uD558\uC9C0 \uB9D0\uACE0 \uBE44\uC6A9\uACFC \uC870\uAC74\uC744 \uD655\uC778\uD558\uC138\uC694. \uAC10\uB2F9 \uAC00\uB2A5\uD55C \uBC94\uC704\uC5D0\uC11C \uD55C \uAC78\uC74C\uC529 \uC9C4\uD589\uD558\uB294 \uAC83\uC774 \uC88B\uC2B5\uB2C8\uB2E4." }] },
    { name: "\uB9C8\uBC95\uC0AC \uCE74\uB4DC \u2014 \uAC00\uC9C4 \uAC83\uC744 \uD65C\uC6A9\uD558\uAE30", symbol: "\u2727", keywords: ["#\uC9D1\uC911", "#\uAE30\uC220", "#\uC2E4\uD589"], reading: "\uC9C0\uAE08 \uAC00\uC9C4 \uACBD\uD5D8\uACFC \uB3C4\uAD6C\uB97C \uC798 \uC870\uD569\uD558\uBA74 \uB9C9\uD600 \uC788\uB358 \uC77C\uC744 \uC6C0\uC9C1\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC0DD\uAC01\uC744 \uAD6C\uCCB4\uC801\uC778 \uACC4\uD68D\uC73C\uB85C \uC62E\uAE30\uACE0, \uC624\uB298 \uCC98\uB9AC\uD560 \uD55C \uAC00\uC9C0\uB97C \uBD84\uBA85\uD788 \uC815\uD574 \uBCF4\uC138\uC694. \uC8FC\uBCC0\uC5D0 \uD544\uC694\uD55C \uB3C4\uC6C0\uC744 \uC694\uCCAD\uD558\uB294 \uAC83\uB3C4 \uB2A5\uB825\uC744 \uBC1C\uD718\uD558\uB294 \uBC29\uBC95\uC785\uB2C8\uB2E4. \uB9D0\uBCF4\uB2E4 \uC2E4\uD589\uC73C\uB85C \uC2E0\uB8B0\uB97C \uC313\uAE30 \uC88B\uC740 \uB0A0\uC785\uB2C8\uB2E4.", fields: [{ title: "\uC5F0\uC560\xB7\uB300\uC778", text: "\uAD00\uC2EC\uACFC \uACE0\uB9C8\uC6C0\uC744 \uAD6C\uCCB4\uC801\uC778 \uB9D0\uB85C \uD45C\uD604\uD574 \uBCF4\uC138\uC694. \uC790\uC2E0\uC744 \uB3CB\uBCF4\uC774\uAC8C \uD558\uB824 \uC560\uC4F0\uAE30\uBCF4\uB2E4 \uC9C4\uC2EC \uC5B4\uB9B0 \uB300\uD654\uAC00 \uD6A8\uACFC\uC801\uC785\uB2C8\uB2E4." }, { title: "\uC77C\xB7\uD559\uC5C5", text: "\uC774\uBBF8 \uC775\uD78C \uAE30\uC220\uC774\uB098 \uC790\uB8CC\uB97C \uC7AC\uAD6C\uC131\uD558\uBA74 \uD6A8\uC728\uC744 \uB192\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC911\uC694\uD55C \uC124\uBA85\uC774\uB098 \uBC1C\uD45C\uB294 \uD575\uC2EC\uC744 \uBA3C\uC800 \uC815\uB9AC\uD558\uC138\uC694." }, { title: "\uAE08\uC804\xB7\uC120\uD0DD", text: "\uD611\uC0C1\uC774\uB098 \uAD6C\uB9E4\uC5D0\uC11C \uBE44\uAD50 \uC815\uBCF4\uB97C \uD65C\uC6A9\uD558\uBA74 \uC720\uB9AC\uD55C \uC120\uD0DD\uC744 \uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uD655\uC2E4\uD558\uC9C0 \uC54A\uC740 \uC218\uC775 \uC57D\uC18D\uC740 \uADFC\uAC70\uB97C \uD655\uC778\uD558\uC138\uC694." }] },
    { name: "\uC5EC\uC0AC\uC81C \uCE74\uB4DC \u2014 \uC870\uC6A9\uD788 \uC0B4\uD53C\uAE30", symbol: "\u263E", keywords: ["#\uC9C1\uAD00", "#\uAD00\uCC30", "#\uBCF4\uB958"], reading: "\uC544\uC9C1 \uB4DC\uB7EC\uB098\uC9C0 \uC54A\uC740 \uC815\uBCF4\uAC00 \uC788\uC744 \uC218 \uC788\uC73C\uB2C8 \uC11C\uB458\uB7EC \uACB0\uB860 \uB0B4\uB9AC\uC9C0 \uC54A\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4. \uB9C8\uC74C\uC5D0 \uAC78\uB9AC\uB294 \uC810\uC744 \uAE30\uB85D\uD558\uACE0 \uC0AC\uC2E4\uACFC \uCD94\uCE21\uC744 \uAD6C\uBD84\uD574 \uBCF4\uC138\uC694. \uC870\uC6A9\uD55C \uC2DC\uAC04\uC744 \uAC00\uC9C0\uBA74 \uBCF5\uC7A1\uD588\uB358 \uC0DD\uAC01\uC774 \uC815\uB9AC\uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uD544\uC694\uD55C \uC9C8\uBB38\uC744 \uC900\uBE44\uD55C \uB4A4 \uB300\uD654\uB97C \uC2DC\uC791\uD558\uBA74 \uB354 \uC815\uD655\uD55C \uB2F5\uC744 \uC5BB\uAE30 \uC27D\uC2B5\uB2C8\uB2E4.", fields: [{ title: "\uC5F0\uC560\xB7\uB300\uC778", text: "\uC0C1\uB300\uC758 \uBC18\uC751\uC744 \uB2E8\uC815\uD558\uC9C0 \uB9D0\uACE0 \uAD81\uAE08\uD55C \uC810\uC744 \uCC28\uBD84\uD558\uAC8C \uBB3C\uC5B4\uBCF4\uC138\uC694. \uB9D0\uD558\uC9C0 \uC54A\uC740 \uAE30\uB300\uAC00 \uC788\uB294\uC9C0\uB3C4 \uC0B4\uD3B4\uBCF4\uBA74 \uC88B\uC2B5\uB2C8\uB2E4." }, { title: "\uC77C\xB7\uD559\uC5C5", text: "\uC790\uB8CC\uB97C \uCDA9\uBD84\uD788 \uC77D\uACE0 \uBE60\uC9C4 \uC870\uAC74\uC774 \uC5C6\uB294\uC9C0 \uD655\uC778\uD558\uB294 \uB0A0\uC785\uB2C8\uB2E4. \uAE09\uD55C \uB2F5\uBCC0\uBCF4\uB2E4 \uC815\uD655\uD55C \uD655\uC778\uC774 \uB354 \uD070 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4." }, { title: "\uAE08\uC804\xB7\uC120\uD0DD", text: "\uACC4\uC57D\uC774\uB098 \uACB0\uC81C \uC870\uAC74\uC758 \uC791\uC740 \uAE00\uC528\uAE4C\uC9C0 \uD655\uC778\uD558\uC138\uC694. \uACB0\uC815\uC774 \uAE09\uD558\uAC8C \uC694\uAD6C\uB41C\uB2E4\uBA74 \uC2DC\uAC04\uC744 \uB354 \uB2EC\uB77C\uACE0 \uC694\uCCAD\uD574\uB3C4 \uC88B\uC2B5\uB2C8\uB2E4." }] },
    { name: "\uC5EC\uD669\uC81C \uCE74\uB4DC \u2014 \uB3CC\uBD04\uACFC \uD48D\uC694", symbol: "\u2740", keywords: ["#\uB3CC\uBD04", "#\uC131\uC7A5", "#\uC5EC\uC720"], reading: "\uC815\uC131 \uB4E4\uC5EC \uC313\uC544\uC628 \uAD00\uACC4\uB098 \uC77C\uC774 \uC870\uAE08\uC529 \uC548\uC815\uAC10\uC744 \uC5BB\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uACB0\uACFC\uB97C \uC7AC\uCD09\uD558\uAE30\uBCF4\uB2E4 \uAFB8\uC900\uD788 \uBCF4\uC0B4\uD53C\uACE0 \uD544\uC694\uD55C \uC790\uC6D0\uC744 \uCC44\uC6CC \uC8FC\uC138\uC694. \uC790\uC2E0\uC5D0\uAC8C\uB3C4 \uCDA9\uBD84\uD55C \uD734\uC2DD\uACFC \uC990\uAC70\uC6C0\uC744 \uD5C8\uB77D\uD558\uB294 \uAC83\uC774 \uC911\uC694\uD569\uB2C8\uB2E4. \uC5EC\uC720 \uC788\uB294 \uD0DC\uB3C4\uAC00 \uC8FC\uBCC0\uC758 \uD611\uB825\uACFC \uC0C8\uB85C\uC6B4 \uC544\uC774\uB514\uC5B4\uB97C \uBD80\uB97C \uC218 \uC788\uC5B4\uC694.", fields: [{ title: "\uC5F0\uC560\xB7\uB300\uC778", text: "\uB530\uB73B\uD55C \uAD00\uC2EC\uC744 \uD45C\uD604\uD558\uACE0 \uD568\uAED8 \uD3B8\uC548\uD55C \uC2DC\uAC04\uC744 \uB9CC\uB4E4\uC5B4 \uBCF4\uC138\uC694. \uB3CC\uBD04\uC774 \uD55C\uCABD\uC5D0\uB9CC \uCE58\uC6B0\uCE58\uC9C0 \uC54A\uB3C4\uB85D \uC11C\uB85C\uC758 \uD544\uC694\uB97C \uB098\uB204\uC138\uC694." }, { title: "\uC77C\xB7\uD559\uC5C5", text: "\uC0AC\uB78C\uACFC \uD658\uACBD\uC744 \uC798 \uC0B4\uD53C\uB294 \uC77C\uC774 \uC88B\uC740 \uACB0\uACFC\uB85C \uC774\uC5B4\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC9C4\uD589 \uC911\uC778 \uD504\uB85C\uC81D\uD2B8\uC758 \uAE30\uBC18\uC744 \uB2E4\uC9C0\uB294 \uB370 \uC9D1\uC911\uD558\uC138\uC694." }, { title: "\uAE08\uC804\xB7\uC120\uD0DD", text: "\uC0DD\uD65C\uC758 \uC9C8\uC744 \uB192\uC774\uB294 \uC9C0\uCD9C\uC740 \uC608\uC0B0 \uC548\uC5D0\uC11C \uACC4\uD68D\uD574 \uBCF4\uC138\uC694. \uAE30\uBD84 \uC804\uD658\uC744 \uC704\uD55C \uC18C\uBE44\uB3C4 \uD55C\uB3C4\uB97C \uC815\uD558\uBA74 \uB9CC\uC871\uC2A4\uB7FD\uC2B5\uB2C8\uB2E4." }] },
    { name: "\uD669\uC81C \uCE74\uB4DC \u2014 \uAE30\uC900\uACFC \uCC45\uC784", symbol: "\u265C", keywords: ["#\uC9C8\uC11C", "#\uCC45\uC784", "#\uACBD\uACC4"], reading: "\uD574\uC57C \uD560 \uC77C\uC758 \uC21C\uC11C\uB97C \uC138\uC6B0\uACE0 \uAE30\uC900\uC744 \uBD84\uBA85\uD788 \uD558\uBA74 \uD750\uB984\uC774 \uC548\uC815\uB429\uB2C8\uB2E4. \uCC45\uC784\uC744 \uB9E1\uC558\uB2E4\uBA74 \uBC94\uC704\uC640 \uB9C8\uAC10 \uC2DC\uC810\uC744 \uAD6C\uCCB4\uC801\uC73C\uB85C \uD569\uC758\uD574 \uBCF4\uC138\uC694. \uBAA8\uB4E0 \uC77C\uC744 \uD63C\uC790 \uD1B5\uC81C\uD558\uB824 \uD558\uAE30\uBCF4\uB2E4 \uC5ED\uD560\uC744 \uB098\uB204\uB294 \uAC83\uB3C4 \uD544\uC694\uD569\uB2C8\uB2E4. \uB2E8\uB2E8\uD55C \uACC4\uD68D\uC5D0 \uC57D\uAC04\uC758 \uC5EC\uC720\uB97C \uB354\uD558\uBA74 \uC608\uC0C1 \uBC16\uC758 \uBCC0\uD654\uC5D0\uB3C4 \uB300\uC751\uD558\uAE30 \uC88B\uC2B5\uB2C8\uB2E4.", fields: [{ title: "\uC5F0\uC560\xB7\uB300\uC778", text: "\uC11C\uB85C\uC758 \uAE30\uB300\uC640 \uACBD\uACC4\uB97C \uBA85\uD655\uD788 \uB098\uB204\uBA74 \uC624\uD574\uAC00 \uC904\uC5B4\uB4ED\uB2C8\uB2E4. \uB0B4 \uBC29\uC2DD\uB9CC \uACE0\uC9D1\uD558\uC9C0 \uB9D0\uACE0 \uC0C1\uB300\uC758 \uAE30\uC900\uB3C4 \uB4E4\uC5B4 \uBCF4\uC138\uC694." }, { title: "\uC77C\xB7\uD559\uC5C5", text: "\uC77C\uC815\uC744 \uAD6C\uC870\uD654\uD558\uACE0 \uC6B0\uC120\uC21C\uC704\uAC00 \uB192\uC740 \uACFC\uC81C\uBD80\uD130 \uCC98\uB9AC\uD558\uC138\uC694. \uB9E1\uC740 \uC5ED\uD560\uACFC \uCC45\uC784\uC744 \uBB38\uC11C\uB85C \uD655\uC778\uD558\uBA74 \uD611\uC5C5\uC774 \uC218\uC6D4\uD569\uB2C8\uB2E4." }, { title: "\uAE08\uC804\xB7\uC120\uD0DD", text: "\uC608\uC0B0\uACFC \uC9C0\uCD9C \uAE30\uC900\uC744 \uC138\uC6B0\uAE30 \uC88B\uC2B5\uB2C8\uB2E4. \uC7A5\uAE30 \uC57D\uC815\uC740 \uD604\uC7AC \uAC10\uB2F9 \uAC00\uB2A5\uD55C \uC218\uC900\uC778\uC9C0 \uB2E4\uC2DC \uACC4\uC0B0\uD574 \uBCF4\uC138\uC694." }] },
    { name: "\uAD50\uD669 \uCE74\uB4DC \u2014 \uBC30\uC6C0\uACFC \uC870\uC5B8", symbol: "\u2726", keywords: ["#\uBC30\uC6C0", "#\uC804\uD1B5", "#\uBA58\uD1A0"], reading: "\uC775\uC219\uD55C \uC6D0\uCE59\uC774\uB098 \uAC80\uC99D\uB41C \uBC29\uBC95\uC774 \uC624\uB298\uC758 \uBB38\uC81C\uB97C \uD478\uB294 \uC2E4\uB9C8\uB9AC\uAC00 \uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uACBD\uD5D8\uC774 \uC788\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uC870\uC5B8\uC744 \uAD6C\uD558\uAC70\uB098 \uAE30\uBCF8\uAE30\uB97C \uB2E4\uC2DC \uC810\uAC80\uD574 \uBCF4\uC138\uC694. \uB2E4\uB9CC \uAD00\uC2B5\uC774 \uC9C0\uAE08 \uC0C1\uD669\uC5D0\uB3C4 \uB9DE\uB294\uC9C0 \uC2A4\uC2A4\uB85C \uD655\uC778\uD558\uB294 \uACFC\uC815\uC740 \uD544\uC694\uD569\uB2C8\uB2E4. \uBC30\uC6B4 \uB0B4\uC6A9\uC744 \uC790\uC2E0\uC758 \uBC29\uC2DD\uC73C\uB85C \uC801\uC6A9\uD558\uBA74 \uD55C\uCE35 \uB2E8\uB2E8\uD55C \uACB0\uACFC\uB97C \uB9CC\uB4E4 \uC218 \uC788\uC2B5\uB2C8\uB2E4.", fields: [{ title: "\uC5F0\uC560\xB7\uB300\uC778", text: "\uC2E0\uB8B0\uD558\uB294 \uC0AC\uB78C\uACFC \uC194\uC9C1\uD558\uAC8C \uC774\uC57C\uAE30\uB97C \uB098\uB204\uBA74 \uAD00\uC810\uC744 \uB113\uD790 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC8FC\uBCC0\uC758 \uC870\uC5B8\uC740 \uCC38\uACE0\uD558\uB418 \uB2F9\uC0AC\uC790\uC758 \uB9C8\uC74C\uC744 \uC9C1\uC811 \uD655\uC778\uD558\uC138\uC694." }, { title: "\uC77C\xB7\uD559\uC5C5", text: "\uAE30\uCD08 \uAC1C\uB150\uC774\uB098 \uD45C\uC900 \uC808\uCC28\uB97C \uB2E4\uC2DC \uC0B4\uD3B4\uBCF4\uBA74 \uB193\uCE5C \uBD80\uBD84\uC744 \uCC3E\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBA58\uD1A0\uB098 \uB3D9\uB8CC\uC5D0\uAC8C \uAD6C\uCCB4\uC801\uC778 \uD53C\uB4DC\uBC31\uC744 \uC694\uCCAD\uD558\uC138\uC694." }, { title: "\uAE08\uC804\xB7\uC120\uD0DD", text: "\uAC80\uC99D\uB41C \uC815\uBCF4\uC640 \uACF5\uC2DD \uC870\uAC74\uC744 \uC6B0\uC120 \uD655\uC778\uD558\uC138\uC694. \uC775\uC219\uD558\uB2E4\uB294 \uC774\uC720\uB9CC\uC73C\uB85C \uC790\uB3D9 \uAC31\uC2E0\uC774\uB098 \uC624\uB798\uB41C \uC120\uD0DD\uC744 \uC720\uC9C0\uD560 \uD544\uC694\uB294 \uC5C6\uC2B5\uB2C8\uB2E4." }] },
    { name: "\uC5F0\uC778 \uCE74\uB4DC \u2014 \uB9C8\uC74C\uC744 \uB098\uB204\uB294 \uC120\uD0DD", symbol: "\u2661", keywords: ["#\uC18C\uD1B5", "#\uAC00\uCE58\uAD00", "#\uD569\uC758"], reading: "\uC911\uC694\uD55C \uC120\uD0DD \uC55E\uC5D0\uC11C \uC790\uC2E0\uC758 \uB9C8\uC74C\uACFC \uC6B0\uC120\uC21C\uC704\uB97C \uC0B4\uD3B4\uBCFC \uB54C\uC785\uB2C8\uB2E4. \uAD00\uACC4\uB098 \uD611\uC5C5\uC5D0\uC11C\uB294 \uC11C\uB85C\uC758 \uAC00\uCE58\uAD00\uC744 \uC194\uC9C1\uD558\uAC8C \uB098\uB204\uBA74 \uB2E4\uC74C \uB2E8\uACC4\uAC00 \uBD84\uBA85\uD574\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC88B\uC740 \uC120\uD0DD\uC740 \uD55C\uCABD\uC758 \uD76C\uC0DD\uB9CC\uC73C\uB85C \uC774\uB8E8\uC5B4\uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uCDA9\uBD84\uD788 \uB4E3\uACE0 \uD569\uC758\uD560\uC218\uB85D \uACB0\uC815\uC5D0 \uB300\uD55C \uD6C4\uD68C\uAC00 \uC904\uC5B4\uB4ED\uB2C8\uB2E4.", fields: [{ title: "\uC5F0\uC560\xB7\uB300\uC778", text: "\uC0C1\uB300\uC640 \uC6D0\uD558\uB294 \uAD00\uACC4\uC758 \uBC29\uD5A5\uC744 \uD3B8\uC548\uD558\uAC8C \uC774\uC57C\uAE30\uD574 \uBCF4\uC138\uC694. \uB208\uCE58\uB85C \uB2F5\uC744 \uB9DE\uD788\uAE30\uBCF4\uB2E4 \uC11C\uB85C\uC758 \uC0DD\uAC01\uC744 \uC9C1\uC811 \uD655\uC778\uD558\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4." }, { title: "\uC77C\xB7\uD559\uC5C5", text: "\uD611\uC5C5 \uC0C1\uB300\uC640 \uBAA9\uD45C\uC640 \uC5ED\uD560\uC744 \uB9DE\uCD94\uBA74 \uC131\uACFC\uAC00 \uC88B\uC544\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC120\uD0DD\uC9C0\uAC00 \uB458\uC774\uB77C\uBA74 \uC7A5\uB2E8\uC810\uC744 \uD568\uAED8 \uC801\uC5B4 \uBE44\uAD50\uD558\uC138\uC694." }, { title: "\uAE08\uC804\xB7\uC120\uD0DD", text: "\uACF5\uB3D9 \uC9C0\uCD9C\uC774\uB098 \uAD6C\uB9E4\uB294 \uAD00\uB828\uB41C \uC0AC\uB78C\uACFC \uBA3C\uC800 \uD569\uC758\uD558\uC138\uC694. \uB2E8\uAE30 \uC774\uC775\uBCF4\uB2E4 \uC911\uC694\uD55C \uAC00\uCE58\uC640 \uC7A5\uAE30 \uBD80\uB2F4\uC744 \uD568\uAED8 \uC0B4\uD3B4\uBCF4\uC138\uC694." }] },
    { name: "\uC804\uCC28 \uCE74\uB4DC \u2014 \uBC29\uD5A5\uC744 \uC815\uD558\uACE0 \uC804\uC9C4", symbol: "\u27A4", keywords: ["#\uCD94\uC9C4\uB825", "#\uBAA9\uD45C", "#\uC870\uC728"], reading: "\uBAA9\uD45C\uB97C \uBD84\uBA85\uD788 \uD558\uACE0 \uC9D1\uC911\uD558\uBA74 \uC9C4\uC804\uC774 \uBE60\uB978 \uB0A0\uC785\uB2C8\uB2E4. \uC5EC\uB7EC \uC694\uAD6C\uAC00 \uB3D9\uC2DC\uC5D0 \uB4E4\uC5B4\uC624\uB354\uB77C\uB3C4 \uBAA8\uB450 \uB530\uB77C\uAC00\uAE30\uBCF4\uB2E4 \uAC00\uC7A5 \uC911\uC694\uD55C \uBC29\uD5A5\uC744 \uC120\uD0DD\uD558\uC138\uC694. \uCD94\uC9C4\uB825\uC740 \uAC15\uD558\uC9C0\uB9CC \uC18D\uB3C4\uAC00 \uC9C0\uB098\uCE58\uBA74 \uC8FC\uBCC0\uACFC \uB9C8\uCC30\uC774 \uC0DD\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC911\uAC04 \uC810\uAC80\uC744 \uD558\uBA70 \uBC29\uD5A5\uC744 \uC870\uC728\uD558\uBA74 \uC6D0\uD558\uB294 \uACF3\uC5D0 \uB354 \uC548\uC815\uC801\uC73C\uB85C \uB3C4\uB2EC\uD569\uB2C8\uB2E4.", fields: [{ title: "\uC5F0\uC560\xB7\uB300\uC778", text: "\uBA3C\uC800 \uB9CC\uB0A8\uC774\uB098 \uB300\uD654\uB97C \uC81C\uC548\uD558\uBA74 \uAD00\uACC4\uC5D0 \uD65C\uAE30\uAC00 \uC0DD\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uB2E4\uB9CC \uC0C1\uB300\uC758 \uC77C\uC815\uACFC \uC758\uC0AC\uB97C \uD655\uC778\uD558\uACE0 \uC18D\uB3C4\uB97C \uB9DE\uCD94\uC138\uC694." }, { title: "\uC77C\xB7\uD559\uC5C5", text: "\uB9C8\uAC10\uC774 \uAC00\uAE4C\uC6B4 \uC77C\uC774\uB098 \uBAA9\uD45C\uAC00 \uBA85\uD655\uD55C \uACFC\uC81C\uC5D0 \uC9D1\uC911\uD558\uAE30 \uC88B\uC2B5\uB2C8\uB2E4. \uC911\uAC04 \uC9C4\uD589 \uC0C1\uD669\uC744 \uACF5\uC720\uD558\uBA74 \uD611\uC5C5\uC758 \uC5C7\uBC15\uC790\uB97C \uC904\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4." }, { title: "\uAE08\uC804\xB7\uC120\uD0DD", text: "\uBAA9\uD45C\uC5D0 \uD544\uC694\uD55C \uC18C\uBE44\uC640 \uCDA9\uB3D9 \uC9C0\uCD9C\uC744 \uAD6C\uBD84\uD558\uC138\uC694. \uBE60\uB978 \uACB0\uC815\uC774 \uD544\uC694\uD574\uB3C4 \uD575\uC2EC \uC870\uAC74\uC744 \uD655\uC778\uD55C \uB4A4 \uC6C0\uC9C1\uC774\uC138\uC694." }] },
    { name: "\uD798 \uCE74\uB4DC \u2014 \uBD80\uB4DC\uB7EC\uC6B4 \uC6A9\uAE30", symbol: "\u2667", keywords: ["#\uC778\uB0B4", "#\uC6A9\uAE30", "#\uC790\uAE30\uC870\uC808"], reading: "\uAC15\uD558\uAC8C \uBC00\uC5B4\uBD99\uC774\uAE30\uBCF4\uB2E4 \uCC28\uBD84\uD55C \uD0DC\uB3C4\uB85C \uC0C1\uD669\uC744 \uB2E4\uB8E8\uB294 \uD798\uC774 \uD544\uC694\uD569\uB2C8\uB2E4. \uAC10\uC815\uC774 \uC62C\uB77C\uC624\uB294 \uC21C\uAC04 \uC7A0\uAE50 \uBA48\uCD94\uBA74 \uB354 \uB098\uC740 \uD45C\uD604\uC744 \uC120\uD0DD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uAFB8\uC900\uD55C \uC791\uC740 \uD589\uB3D9\uC740 \uC0DD\uAC01\uBCF4\uB2E4 \uD070 \uBCC0\uD654\uB97C \uB9CC\uB4ED\uB2C8\uB2E4. \uC790\uC2E0\uACFC \uD0C0\uC778\uC5D0\uAC8C \uC870\uAE08 \uB354 \uB108\uADF8\uB7EC\uC6CC\uC838\uB3C4 \uAD1C\uCC2E\uC2B5\uB2C8\uB2E4.", fields: [{ title: "\uC5F0\uC560\xB7\uB300\uC778", text: "\uC608\uBBFC\uD55C \uC8FC\uC81C\uB294 \uBAA9\uC18C\uB9AC\uB97C \uB192\uC774\uAE30\uBCF4\uB2E4 \uCC9C\uCC9C\uD788 \uB9D0\uD574 \uBCF4\uC138\uC694. \uC0C1\uB300\uC758 \uC57D\uD55C \uBD80\uBD84\uC744 \uC9C0\uC801\uD558\uAE30\uBCF4\uB2E4 \uD544\uC694\uD55C \uB3C4\uC6C0\uC744 \uBB3C\uC5B4\uBCF4\uB294 \uD3B8\uC774 \uB0AB\uC2B5\uB2C8\uB2E4." }, { title: "\uC77C\xB7\uD559\uC5C5", text: "\uBC18\uBCF5\uB418\uB294 \uACFC\uC81C\uB3C4 \uC77C\uC815\uD55C \uC18D\uB3C4\uB85C \uC774\uC5B4\uAC00\uBA74 \uC131\uACFC\uAC00 \uC313\uC785\uB2C8\uB2E4. \uB9C9\uD788\uB294 \uBD80\uBD84\uC740 \uC7A0\uC2DC \uC26C\uACE0 \uB2E4\uB978 \uBC29\uBC95\uC744 \uC2DC\uB3C4\uD558\uC138\uC694." }, { title: "\uAE08\uC804\xB7\uC120\uD0DD", text: "\uC989\uAC01\uC801\uC778 \uB9CC\uC871\uC744 \uC704\uD55C \uC9C0\uCD9C\uC740 \uC7A0\uAE50 \uBBF8\uB904 \uBCF4\uC138\uC694. \uACC4\uD68D\uC744 \uAFB8\uC900\uD788 \uC9C0\uD0A4\uB294 \uAC83\uC774 \uC624\uB298\uC758 \uAC00\uC7A5 \uD070 \uC7AC\uC815\uC801 \uAC15\uC810\uC785\uB2C8\uB2E4." }] },
    { name: "\uC740\uB454\uC790 \uCE74\uB4DC \u2014 \uB098\uB9CC\uC758 \uC810\uAC80 \uC2DC\uAC04", symbol: "\u263C", keywords: ["#\uC131\uCC30", "#\uC815\uB9AC", "#\uC9D1\uC911"], reading: "\uC678\uBD80\uC758 \uC18C\uC74C\uC5D0\uC11C \uC7A0\uC2DC \uB5A8\uC5B4\uC838 \uC0DD\uAC01\uC744 \uC815\uB9AC\uD558\uBA74 \uC911\uC694\uD55C \uB2E8\uC11C\uAC00 \uBCF4\uC785\uB2C8\uB2E4. \uD63C\uC790 \uC9D1\uC911\uD560 \uC2DC\uAC04\uC744 \uD655\uBCF4\uD558\uACE0 \uC9C0\uAE08\uAE4C\uC9C0\uC758 \uC9C4\uD589 \uC0C1\uD669\uC744 \uB3CC\uC544\uBCF4\uC138\uC694. \uBAA8\uB4E0 \uB2F5\uC744 \uC624\uB298 \uCC3E\uC544\uC57C \uD558\uB294 \uAC83\uC740 \uC544\uB2D9\uB2C8\uB2E4. \uCC28\uBD84\uD788 \uC815\uB9AC\uD55C \uB4A4 \uD544\uC694\uD55C \uD55C \uC0AC\uB78C\uC5D0\uAC8C \uC758\uACAC\uC744 \uAD6C\uD558\uBA74 \uB2E4\uC74C \uB2E8\uACC4\uAC00 \uC120\uBA85\uD574\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4.", fields: [{ title: "\uC5F0\uC560\xB7\uB300\uC778", text: "\uD63C\uC790\uB9CC\uC758 \uC2DC\uAC04\uC774 \uD544\uC694\uD558\uB2E4\uBA74 \uC774\uC720\uC640 \uAE30\uAC04\uC744 \uBD80\uB4DC\uB7FD\uAC8C \uC124\uBA85\uD558\uC138\uC694. \uCE68\uBB35\uC73C\uB85C \uAC70\uB9AC\uB97C \uB450\uAE30\uBCF4\uB2E4 \uB9C8\uC74C\uC744 \uC815\uB9AC\uD55C \uB4A4 \uB300\uD654\uB97C \uC774\uC5B4\uAC00\uBA74 \uC88B\uC2B5\uB2C8\uB2E4." }, { title: "\uC77C\xB7\uD559\uC5C5", text: "\uBC29\uD574 \uC694\uC18C\uB97C \uC904\uC774\uACE0 \uD63C\uC790 \uB9C8\uBB34\uB9AC\uD560 \uC218 \uC788\uB294 \uC77C\uC5D0 \uC9D1\uC911\uD558\uAE30 \uC88B\uC2B5\uB2C8\uB2E4. \uBC30\uC6B4 \uB0B4\uC6A9\uC744 \uC694\uC57D\uD558\uAC70\uB098 \uBCF5\uC2B5\uD574 \uBCF4\uC138\uC694." }, { title: "\uAE08\uC804\xB7\uC120\uD0DD", text: "\uAD6C\uB9E4 \uC804 \uD544\uC694\uC131\uACFC \uC0AC\uC6A9 \uBE48\uB3C4\uB97C \uC810\uAC80\uD558\uBA74 \uBD88\uD544\uC694\uD55C \uC18C\uBE44\uB97C \uC904\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC911\uC694\uD55C \uC120\uD0DD\uC740 \uC790\uB8CC\uB97C \uC815\uB9AC\uD55C \uB4A4 \uACB0\uC815\uD558\uC138\uC694." }] },
    { name: "\uC6B4\uBA85\uC758 \uC218\uB808\uBC14\uD034 \u2014 \uBCC0\uD654\uC758 \uD750\uB984", symbol: "\u25C9", keywords: ["#\uC804\uD658", "#\uAE30\uD68C", "#\uC720\uC5F0\uD568"], reading: "\uC608\uC0C1\uACFC \uB2E4\uB978 \uBCC0\uD654\uAC00 \uC0DD\uAE38 \uC218 \uC788\uC9C0\uB9CC, \uADF8\uAC83\uC774 \uACE7 \uB098\uC05C \uACB0\uACFC\uB97C \uB73B\uD558\uC9C0\uB294 \uC54A\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uC0C1\uD669\uC744 \uBE60\uB974\uAC8C \uD30C\uC545\uD558\uACE0 \uB0B4\uAC00 \uC870\uC815\uD560 \uC218 \uC788\uB294 \uBD80\uBD84\uBD80\uD130 \uC0B4\uD3B4\uBCF4\uC138\uC694. \uC6B0\uC5F0\uD55C \uC81C\uC548\uC774\uB098 \uB9CC\uB0A8\uC740 \uC5F4\uC5B4 \uB450\uB418 \uC870\uAC74\uC744 \uD655\uC778\uD558\uB294 \uD0DC\uB3C4\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. \uBCC0\uD654\uC5D0 \uB9DE\uCDB0 \uACC4\uD68D\uC744 \uC870\uAE08 \uC218\uC815\uD558\uBA74 \uC0C8 \uAE30\uD68C\uB97C \uBC1C\uACAC\uD560 \uC218 \uC788\uC5B4\uC694.", fields: [{ title: "\uC5F0\uC560\xB7\uB300\uC778", text: "\uC608\uC815\uC5D0 \uC5C6\uB358 \uC5F0\uB77D\uC774\uB098 \uB9CC\uB0A8\uC774 \uB300\uD654\uC758 \uACC4\uAE30\uAC00 \uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC0C1\uB300\uC758 \uBC18\uC751\uC5D0 \uC758\uBBF8\uB97C \uACFC\uD558\uAC8C \uBD80\uC5EC\uD558\uAE30\uBCF4\uB2E4 \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uC774\uC57C\uAE30\uB97C \uC774\uC5B4\uAC00\uC138\uC694." }, { title: "\uC77C\xB7\uD559\uC5C5", text: "\uC77C\uC815\uC774\uB098 \uC5ED\uD560\uC774 \uBC14\uB00C\uBA74 \uC6B0\uC120\uC21C\uC704\uB97C \uB2E4\uC2DC \uC815\uB9AC\uD558\uC138\uC694. \uB3CC\uBC1C \uC5C5\uBB34\uC5D0 \uB300\uBE44\uD574 \uD575\uC2EC \uACFC\uC81C\uC5D0\uB294 \uC5EC\uC720 \uC2DC\uAC04\uC744 \uB0A8\uACA8 \uB450\uB294 \uAC83\uC774 \uC88B\uC2B5\uB2C8\uB2E4." }, { title: "\uAE08\uC804\xB7\uC120\uD0DD", text: "\uC870\uAC74\uC774 \uBC14\uB010 \uC81C\uC548\uC740 \uCC98\uC74C \uB4E4\uC740 \uC124\uBA85\uACFC \uD604\uC7AC \uB0B4\uC6A9\uC744 \uB300\uC870\uD574 \uBCF4\uC138\uC694. \uAE30\uD68C\uCC98\uB7FC \uBCF4\uC5EC\uB3C4 \uC190\uC2E4 \uAC00\uB2A5\uC131\uACFC \uCC45\uC784 \uBC94\uC704\uB97C \uD655\uC778\uD574\uC57C \uD569\uB2C8\uB2E4." }] },
    { name: "\uBCC4 \uCE74\uB4DC \u2014 \uCC9C\uCC9C\uD788 \uBE5B\uB098\uB294 \uAC00\uB2A5\uC131", symbol: "\u2B50", keywords: ["#\uD76C\uB9DD", "#\uAFB8\uC900\uD568", "#\uBC29\uD5A5\uC810\uAC80"], reading: "\uC9C0\uAE08\uC740 \uACB0\uACFC\uB97C \uC11C\uB450\uB974\uAE30\uBCF4\uB2E4 \uBC29\uD5A5\uC744 \uB2E4\uB4EC\uC744 \uB54C\uC608\uC694. \uAFB8\uC900\uD788 \uC774\uC5B4\uC628 \uC77C\uC774 \uC791\uC740 \uACB0\uC2E4\uB85C \uC774\uC5B4\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uB9C8\uC74C\uC744 \uD68C\uBCF5\uD558\uACE0 \uC7A5\uAE30\uC801\uC778 \uBAA9\uD45C\uB97C \uB2E4\uC2DC \uBC14\uB77C\uBCF4\uBA74 \uB2E4\uC74C \uAC78\uC74C\uC774 \uBCF4\uC785\uB2C8\uB2E4. \uD070 \uBCC0\uD654\uBCF4\uB2E4 \uC624\uB298 \uC2E4\uCC9C\uD560 \uC218 \uC788\uB294 \uC791\uC740 \uD589\uB3D9 \uD558\uB098\uB97C \uC815\uD574 \uC774\uC5B4\uAC00 \uBCF4\uC138\uC694.", fields: [{ title: "\uC5F0\uC560\xB7\uB300\uC778", text: "\uD3B8\uC548\uD55C \uB300\uD654\uC640 \uC194\uC9C1\uD55C \uACA9\uB824\uAC00 \uAD00\uACC4\uC5D0 \uC628\uAE30\uB97C \uB354\uD569\uB2C8\uB2E4. \uC544\uC9C1 \uC11C\uBA39\uD55C \uC0AC\uC774\uB77C\uBA74 \uBD80\uB2F4 \uC5C6\uB294 \uC548\uBD80\uBD80\uD130 \uC2DC\uC791\uD574 \uBCF4\uC138\uC694." }, { title: "\uC77C\xB7\uD559\uC5C5", text: "\uC7A5\uAE30 \uACFC\uC81C\uC758 \uC9C4\uD589 \uC0C1\uD669\uC744 \uD655\uC778\uD558\uACE0 \uD604\uC2E4\uC801\uC778 \uB2E4\uC74C \uBAA9\uD45C\uB97C \uC138\uC6B0\uAE30 \uC88B\uC2B5\uB2C8\uB2E4. \uAFB8\uC900\uD788 \uC313\uC740 \uAE30\uB85D\uC774\uB098 \uACB0\uACFC\uBB3C\uC744 \uC815\uB9AC\uD574 \uB450\uC138\uC694." }, { title: "\uAE08\uC804\xB7\uC120\uD0DD", text: "\uD76C\uB9DD\uC801\uC778 \uC804\uB9DD\uB9CC \uBBFF\uAE30\uBCF4\uB2E4 \uC218\uC785\uACFC \uC9C0\uCD9C \uACC4\uD68D\uC744 \uAD6C\uCCB4\uC801\uC73C\uB85C \uD655\uC778\uD558\uC138\uC694. \uC791\uC740 \uC800\uCD95\uC774\uB098 \uC2E4\uC6A9\uC801\uC778 \uC900\uBE44\uAC00 \uC548\uC815\uAC10\uC744 \uC90D\uB2C8\uB2E4." }] }
  ];

  // src/compatibility.js
  var ELEMENTS = ["\uBAA9", "\uD654", "\uD1A0", "\uAE08", "\uC218"];
  var GENERATES3 = { \uBAA9: "\uD654", \uD654: "\uD1A0", \uD1A0: "\uAE08", \uAE08: "\uC218", \uC218: "\uBAA9" };
  var CONTROLS3 = { \uBAA9: "\uD1A0", \uD1A0: "\uC218", \uC218: "\uD654", \uD654: "\uAE08", \uAE08: "\uBAA9" };
  var DAY_BRANCH = { \u5B50: "\uB9D0\uC744 \uAEBC\uB0B4\uAE30 \uC804 \uC11C\uB85C\uC758 \uC0DD\uAC01\uC744 \uD655\uC778\uD558\uB294 \uB300\uD654\uAC00 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4.", \u4E11: "\uC2E0\uB8B0\uB294 \uC57D\uC18D\uC744 \uC9C0\uD0A4\uB294 \uC791\uC740 \uD589\uB3D9\uC5D0\uC11C \uC313\uC785\uB2C8\uB2E4.", \u5BC5: "\uD568\uAED8 \uC0C8\uB85C\uC6B4 \uC77C\uC744 \uC2DC\uC791\uD558\uBA74 \uAD00\uACC4\uC5D0 \uD65C\uAE30\uAC00 \uC0DD\uAE41\uB2C8\uB2E4.", \u536F: "\uBD80\uB4DC\uB7FD\uACE0 \uAD6C\uCCB4\uC801\uC778 \uD45C\uD604\uC774 \uC624\uD574\uB97C \uC904\uC785\uB2C8\uB2E4.", \u8FB0: "\uC0C1\uD669\uC774 \uBC14\uB014 \uB54C \uC5ED\uD560\uACFC \uAE30\uB300\uB97C \uB2E4\uC2DC \uB9DE\uCD94\uBA74 \uC88B\uC2B5\uB2C8\uB2E4.", \u5DF3: "\uCD94\uCE21\uD558\uAE30\uBCF4\uB2E4 \uC9C1\uC811 \uBB3B\uACE0 \uB2F5\uD560 \uB54C \uB9C8\uC74C\uC774 \uC798 \uC804\uD574\uC9D1\uB2C8\uB2E4.", \u5348: "\uD568\uAED8 \uC990\uAE30\uB294 \uD65C\uB3D9\uACFC \uAC01\uC790\uC758 \uD734\uC2DD \uC2DC\uAC04\uC744 \uADE0\uD615 \uC788\uAC8C \uB450\uC138\uC694.", \u672A: "\uC11C\uB85C\uC758 \uBC30\uB824\uAC00 \uD55C\uCABD\uC5D0 \uCE58\uC6B0\uCE58\uC9C0 \uC54A\uB3C4\uB85D \uD544\uC694\uB97C \uB098\uB220 \uBCF4\uC138\uC694.", \u7533: "\uB300\uD654\uC758 \uC7AC\uBBF8\uAC00 \uAD00\uACC4\uB97C \uC0B4\uB9AC\uC9C0\uB9CC \uB17C\uC7C1\uC740 \uC774\uD574\uB97C \uBAA9\uD45C\uB85C \uD574\uBCF4\uC138\uC694.", \u9149: "\uAE30\uB300\uD558\uB294 \uAE30\uC900\uC744 \uBBF8\uB9AC \uAD6C\uCCB4\uC801\uC73C\uB85C \uB098\uB204\uBA74 \uD3B8\uC548\uD569\uB2C8\uB2E4.", \u620C: "\uAC08\uB4F1\uC774 \uC788\uC5B4\uB3C4 \uB300\uD654\uB97C \uC774\uC5B4\uAC00\uB294 \uCC45\uC784\uAC10\uC774 \uC2E0\uB8B0\uB97C \uB9CC\uB4ED\uB2C8\uB2E4.", \u4EA5: "\uC815\uC11C\uC801 \uAD50\uAC10\uACFC \uAC01\uC790\uC758 \uC790\uC720\uB97C \uD568\uAED8 \uC874\uC911\uD558\uBA74 \uC88B\uC2B5\uB2C8\uB2E4." };
  var TWELVE_HOURS = [
    { id: "jasi", name: "\uC790\uC2DC", range: "23~01\uC2DC", start: 23, end: 1, representative: "00:30" },
    { id: "chuksi", name: "\uCD95\uC2DC", range: "01~03\uC2DC", start: 1, end: 3, representative: "02:00" },
    { id: "inshi", name: "\uC778\uC2DC", range: "03~05\uC2DC", start: 3, end: 5, representative: "04:00" },
    { id: "myosi", name: "\uBB18\uC2DC", range: "05~07\uC2DC", start: 5, end: 7, representative: "06:00" },
    { id: "jinshi", name: "\uC9C4\uC2DC", range: "07~09\uC2DC", start: 7, end: 9, representative: "08:00" },
    { id: "sashi", name: "\uC0AC\uC2DC", range: "09~11\uC2DC", start: 9, end: 11, representative: "10:00" },
    { id: "oshi", name: "\uC624\uC2DC", range: "11~13\uC2DC", start: 11, end: 13, representative: "12:00" },
    { id: "mishi", name: "\uBBF8\uC2DC", range: "13~15\uC2DC", start: 13, end: 15, representative: "14:00" },
    { id: "shinshi", name: "\uC2E0\uC2DC", range: "15~17\uC2DC", start: 15, end: 17, representative: "16:00" },
    { id: "yushi", name: "\uC720\uC2DC", range: "17~19\uC2DC", start: 17, end: 19, representative: "18:00" },
    { id: "sulshi", name: "\uC220\uC2DC", range: "19~21\uC2DC", start: 19, end: 21, representative: "20:00" },
    { id: "haeshi", name: "\uD574\uC2DC", range: "21~23\uC2DC", start: 21, end: 23, representative: "22:00" }
  ];
  function getTraditionalHour(id) {
    return TWELVE_HOURS.find((item) => item.id === id) || null;
  }
  function traditionalHourForTime(time) {
    if (!time || time === "\uC2DC\uAC04 \uBAA8\uB984") return null;
    const hour = Number(time.slice(0, 2)), minute = Number(time.slice(3, 5));
    const decimal = hour + minute / 60;
    return decimal >= 23.5 || decimal < 1.5 ? TWELVE_HOURS[0] : TWELVE_HOURS.find((item) => decimal >= item.start && decimal < item.end) || TWELVE_HOURS[0];
  }
  function traditionalTimeLabel(time, periodId) {
    if (!time || time === "\uC2DC\uAC04 \uBAA8\uB984") {
      const savedPeriod = getTraditionalHour(periodId);
      return savedPeriod ? `${savedPeriod.name} (${savedPeriod.range})` : "\uC2DC\uAC04 \uBAA8\uB984";
    }
    const period = getTraditionalHour(periodId) || traditionalHourForTime(time);
    return period ? `${period.name} (${period.range})` : time;
  }
  function correctedBirthTimeLabel(chart, profile) {
    const periodId = chart?.timeCorrection?.periodId || profile?.timePeriod || traditionalHourForTime(profile?.time)?.id;
    return traditionalTimeLabel(profile?.time, periodId);
  }
  function formatSajuTime(hour, minute) {
    const h = Number(hour), m = Number(minute);
    if (!Number.isInteger(h) || h < 1 || h > 24 || !Number.isInteger(m) || m < 0 || m > 59) throw new RangeError("\uD0DC\uC5B4\uB09C \uC2DC\uAC01\uC740 01~24\uC2DC\uC640 00~59\uBD84\uC73C\uB85C \uC785\uB825\uD574 \uC8FC\uC138\uC694.");
    return `${String(h === 24 ? 0 : h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }
  function analyzeCompatibility(firstInput, secondInput) {
    const chart = compareSaju(firstInput, secondInput);
    const [a, b] = chart.dayMasterElements;
    const relation2 = a === b ? "same" : GENERATES3[a] === b ? "firstSupports" : GENERATES3[b] === a ? "secondSupports" : CONTROLS3[a] === b ? "firstControls" : "secondControls";
    const relationPoints = { same: 9, firstSupports: 13, secondSupports: 11, firstControls: -7, secondControls: -5 }[relation2];
    const firstLow = ELEMENTS.filter((e) => (chart.first.elements[e] || 0) <= 1);
    const secondLow = ELEMENTS.filter((e) => (chart.second.elements[e] || 0) <= 1);
    const firstFills = secondLow.filter((e) => (chart.first.elements[e] || 0) > (chart.second.elements[e] || 0));
    const secondFills = firstLow.filter((e) => (chart.second.elements[e] || 0) > (chart.first.elements[e] || 0));
    const mutual = firstFills.length + secondFills.length;
    const overlap = ELEMENTS.filter((e) => chart.first.elements[e] > 0 && chart.second.elements[e] > 0).length;
    const score = Math.max(48, Math.min(96, 68 + relationPoints + Math.min(12, mutual * 4) + Math.max(-5, overlap - 3)));
    const summary = relation2 === "same" ? "\uBE44\uC2B7\uD55C \uAE30\uC900\uACFC \uAD00\uC2EC\uC0AC\uB97C \uBC14\uD0D5\uC73C\uB85C \uD3B8\uC548\uD55C \uACF5\uAC10\uB300\uB97C \uB9CC\uB4E4 \uC218 \uC788\uC5B4\uC694." : relation2 === "firstSupports" ? "\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC758 \uAE30\uC6B4\uC774 \uC0C1\uB300\uBC29\uC744 \uBD81\uB3CB\uC6CC \uD568\uAED8 \uC131\uC7A5\uD558\uAE30 \uC88B\uC740 \uC870\uD569\uC774\uC5D0\uC694." : relation2 === "secondSupports" ? "\uC0C1\uB300\uBC29\uC758 \uAE30\uC6B4\uC774 \uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC5D0\uAC8C \uD798\uC744 \uBCF4\uD0DC\uB294 \uC870\uD569\uC774\uC5D0\uC694." : relation2 === "firstControls" ? "\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC774 \uBC29\uD5A5\uC744 \uBE60\uB974\uAC8C \uC7A1\uC744 \uC218 \uC788\uC5B4, \uC0C1\uB300\uC758 \uC758\uACAC\uC744 \uD655\uC778\uD558\uBA74 \uC870\uD654\uAC00 \uC88B\uC544\uC838\uC694." : "\uC0C1\uB300\uBC29\uC774 \uBC29\uD5A5\uC744 \uC8FC\uB3C4\uD558\uAE30 \uC26C\uC6B4 \uC870\uD569\uC774\uB77C, \uC11C\uB85C\uC758 \uC120\uD0DD\uAD8C\uC744 \uC874\uC911\uD558\uB294 \uAC83\uC774 \uC911\uC694\uD574\uC694.";
    const complement = mutual ? `\uC11C\uB85C\uC5D0\uAC8C 1\uAC1C \uC774\uD558\uB85C \uC801\uAC8C \uB098\uD0C0\uB09C \uC624\uD589 \uC911 ${[.../* @__PURE__ */ new Set([...firstFills, ...secondFills])].join("\xB7")} \uAE30\uC6B4\uC774 \uC0C1\uB300 \uBA85\uC2DD\uC5D0\uB294 \uB354 \uB9CE\uC774 \uC788\uC5B4 \uBCF4\uC644\uC810\uC774 \uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC624\uD589 \uBD84\uD3EC\uB294 \uCC38\uACE0 \uC790\uB8CC\uB85C \uBCF4\uACE0, \uC2E4\uC81C \uC0DD\uD65C\uC5D0\uC11C \uC11C\uB85C\uC758 \uAC15\uC810\uC744 \uB098\uB204\uC5B4 \uC4F0\uB294 \uAC83\uC774 \uC911\uC694\uD569\uB2C8\uB2E4.` : `\uD55C\uCABD\uC758 \uC801\uC740 \uC624\uD589\uC744 \uC0C1\uB300\uAC00 \uB354 \uB9CE\uC774 \uAC00\uC9C4 \uB69C\uB837\uD55C \uBCF4\uC644 \uAD00\uACC4\uB294 \uB9CE\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB300\uC2E0 \uAC01\uC790 \uAC15\uD55C ${ELEMENTS.filter((e) => chart.first.elements[e] >= 2 && chart.second.elements[e] >= 2).join("\xB7") || "\uAE30\uC6B4"}\uC744 \uD568\uAED8 \uD65C\uC6A9\uD558\uACE0, \uBD80\uC871\uD55C \uBD80\uBD84\uC740 \uC5ED\uD560\uC744 \uB098\uB204\uC5B4 \uBCF4\uC644\uD560 \uC218 \uC788\uC5B4\uC694.`;
    const firstBranch = chart.first.pillars.day[1], secondBranch = chart.second.pillars.day[1];
    const communication = relation2 === "same" ? "\uBE44\uC2B7\uD55C \uAE30\uC900\uC774 \uACF5\uAC10\uB300\uB97C \uB9CC\uB4E4\uC9C0\uB9CC, \uC11C\uB85C \uAC19\uC740 \uC0DD\uAC01\uC77C \uAC83\uC774\uB77C \uB118\uACA8\uC9DA\uC9C0 \uC54A\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4. \uAD81\uAE08\uD55C \uC810\uC740 \uC9C1\uC811 \uD655\uC778\uD558\uBA74 \uBD88\uD544\uC694\uD55C \uC624\uD574\uB97C \uC904\uC77C \uC218 \uC788\uC5B4\uC694." : relation2.includes("Supports") ? "\uD55C \uC0AC\uB78C\uC774 \uAC74\uB128 \uACA9\uB824\uAC00 \uC0C1\uB300\uC758 \uC790\uC2E0\uAC10\uC73C\uB85C \uC774\uC5B4\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uB3C4\uC6C0\uC744 \uC8FC\uACE0\uBC1B\uB294 \uBC29\uC2DD\uB3C4 \uD568\uAED8 \uB9DE\uCDB0 \uBCF4\uC138\uC694." : "\uACB0\uC815 \uC18D\uB3C4\uB098 \uC8FC\uB3C4\uAD8C\uC5D0\uC11C \uCC28\uC774\uAC00 \uB0A0 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC911\uC694\uD55C \uC774\uC57C\uAE30\uB294 \uBC88\uAC08\uC544 \uB9D0\uD558\uACE0, \uD569\uC758\uD55C \uB0B4\uC6A9\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uBCF4\uC138\uC694.";
    const affection = `\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC758 \uC77C\uC8FC ${chart.first.pillars.day}\uC5D0\uC11C\uB294 ${DAY_BRANCH[firstBranch]} \uC0C1\uB300\uBC29\uC758 \uC77C\uC8FC ${chart.second.pillars.day}\uC5D0\uC11C\uB294 ${DAY_BRANCH[secondBranch]}`;
    const cooperation = `\uB450 \uC0AC\uB78C\uC758 \uC624\uD589 \uC911 ${overlap}\uAC1C\uAC00 \uACF5\uD1B5\uC73C\uB85C \uB098\uD0C0\uB098 \uD568\uAED8 \uC775\uC219\uD558\uAC8C \uB2E4\uB8F0 \uC218 \uC788\uB294 \uC601\uC5ED\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC77C\uC744 \uB098\uB20C \uB54C\uB294 \uAC01\uC790\uC758 \uAC15\uD55C \uC624\uD589\uC744 \uAE30\uC900\uC73C\uB85C \uC5ED\uD560\uC744 \uC815\uD558\uACE0, \uC57D\uD55C \uBD80\uBD84\uC740 \uCCB4\uD06C\uB9AC\uC2A4\uD2B8\uB098 \uC77C\uC815 \uACF5\uC720\uB85C \uBCF4\uC644\uD574 \uBCF4\uC138\uC694.`;
    const advice2 = relation2.includes("Controls") ? "\uC758\uACAC\uC774 \uBD80\uB52A\uD788\uBA74 \uBC14\uB85C \uACB0\uB860\uC744 \uB0B4\uAE30\uBCF4\uB2E4 \uAC01\uC790 \uC6D0\uD558\uB294 \uACB0\uACFC\uC640 \uC591\uBCF4 \uAC00\uB2A5\uD55C \uC870\uAC74\uC744 \uBA3C\uC800 \uB9D0\uD574 \uBCF4\uC138\uC694. \uACB0\uC815\uAD8C\uC744 \uD55C\uCABD\uC5D0\uB9CC \uB450\uC9C0 \uC54A\uACE0 \uBC88\uAC08\uC544 \uB9E1\uC73C\uBA74 \uBD80\uB2F4\uC774 \uC904\uC5B4\uB4ED\uB2C8\uB2E4." : "\uB9C8\uC74C\uC774 \uB2E4\uB97C \uB54C \uC0C1\uB300\uC758 \uC758\uB3C4\uB97C \uCD94\uCE21\uD558\uAE30\uBCF4\uB2E4 \uAD6C\uCCB4\uC801\uC73C\uB85C \uD655\uC778\uD574 \uBCF4\uC138\uC694. \uC815\uAE30\uC801\uC73C\uB85C \uC77C\uC815\uACFC \uAE30\uB300\uB97C \uB9DE\uCD94\uB294 \uC9E7\uC740 \uB300\uD654\uAC00 \uC791\uC740 \uC624\uD574\uB97C \uC904\uC5EC \uC90D\uB2C8\uB2E4.";
    const complementPairs = [...firstFills.map((element) => ({ giver: "first", receiver: "second", element })), ...secondFills.map((element) => ({ giver: "second", receiver: "first", element }))];
    return { ...chart, relationKey: relation2, score, summary, complement, complementPairs, sharedElements: ELEMENTS.filter((element) => chart.first.elements[element] > 0 && chart.second.elements[element] > 0), firstDayPillar: chart.first.pillars.day, secondDayPillar: chart.second.pillars.day, people: { first: firstInput.name || "\uCCAB \uBC88\uC9F8 \uC0AC\uB78C", second: secondInput.name || "\uC0C1\uB300\uBC29" }, cards: [{ key: "communication", title: "\uC131\uACA9\xB7\uC18C\uD1B5", text: communication }, { key: "affection", title: "\uC5F0\uC560\xB7\uC560\uC815", text: affection }, { key: "cooperation", title: "\uD604\uC2E4\xB7\uD611\uC5C5", text: cooperation }], advice: advice2 };
  }

  // src/weekly-lotto.js
  var ELEMENTS2 = ["\uBAA9", "\uD654", "\uD1A0", "\uAE08", "\uC218"];
  var ELEMENT_COLOR = { \uBAA9: "\uCD08\uB85D\uC0C9", \uD654: "\uB530\uB73B\uD55C \uC8FC\uD669\uC0C9", \uD1A0: "\uCC28\uBD84\uD55C \uD669\uD1A0\uC0C9", \uAE08: "\uBC1D\uC740 \uD68C\uC0C9", \uC218: "\uC9D9\uC740 \uB0A8\uC0C9" };
  var ELEMENT_DIRECTION = { \uBAA9: "\uB3D9\uCABD", \uD654: "\uB0A8\uCABD", \uD1A0: "\uC911\uC559 (\uB0A8\uC11C\uCABD)", \uAE08: "\uC11C\uCABD", \uC218: "\uBD81\uCABD" };
  var KEYWORDS = { \uBAA9: ["\uC0C8\uB85C\uC6B4 \uC2DC\uB3C4", "\uCC9C\uCC9C\uD788 \uC131\uC7A5", "\uAC00\uBCBC\uC6B4 \uACC4\uD68D"], \uD654: ["\uD65C\uAE30 \uC788\uB294 \uB300\uD654", "\uC791\uC740 \uC990\uAC70\uC6C0", "\uAE30\uBD84 \uC804\uD658"], \uD1A0: ["\uCC28\uBD84\uD55C \uC120\uD0DD", "\uAE30\uBC18 \uB2E4\uC9C0\uAE30", "\uC0DD\uD65C\uC758 \uADE0\uD615"], \uAE08: ["\uC815\uB3C8\uB41C \uAE30\uC900", "\uAF3C\uAF3C\uD55C \uD655\uC778", "\uAC04\uACB0\uD55C \uC120\uD0DD"], \uC218: ["\uC720\uC5F0\uD55C \uD750\uB984", "\uC624\uD6C4\uC758 \uC5EC\uC720", "\uAC00\uBCBC\uC6B4 \uB9C8\uC74C"] };
  var NOTES = { \uBAA9: "\uBAA9 \uAE30\uC6B4\uC758 \uC131\uC7A5 \uC774\uBBF8\uC9C0\uB97C \uC0B4\uB824, \uC775\uC219\uD55C \uBC29\uC2DD\uC5D0 \uC791\uC740 \uBCC0\uD654\uB97C \uB354\uD574 \uBCF4\uB294 \uD55C \uC8FC\uC608\uC694.", \uD654: "\uD654 \uAE30\uC6B4\uC758 \uD65C\uAE30\uB97C \uCC38\uACE0\uD574, \uC990\uAC70\uC6B4 \uB300\uD654\uC640 \uC791\uC740 \uAE30\uD68C\uB97C \uAC00\uBCCD\uAC8C \uC0B4\uD3B4\uBCF4\uC138\uC694.", \uD1A0: "\uD1A0 \uAE30\uC6B4\uC758 \uC548\uC815\uAC10\uC744 \uC911\uC2EC\uC5D0 \uB450\uACE0, \uBB34\uB9AC\uD55C \uAE30\uB300\uBCF4\uB2E4 \uACC4\uD68D\uD55C \uBC94\uC704 \uC548\uC5D0\uC11C \uC990\uACA8 \uBCF4\uC138\uC694.", \uAE08: "\uAE08 \uAE30\uC6B4\uC758 \uC815\uB3C8\uB41C \uC131\uD5A5\uCC98\uB7FC \uC22B\uC790\uC640 \uC9C0\uCD9C \uAE30\uC900\uC744 \uBBF8\uB9AC \uC815\uD558\uBA74 \uB9C8\uC74C\uC774 \uD55C\uACB0 \uD3B8\uD569\uB2C8\uB2E4.", \uC218: "\uC218 \uAE30\uC6B4\uC758 \uC720\uC5F0\uD55C \uD750\uB984\uC744 \uB5A0\uC62C\uB9AC\uBA70, \uACB0\uACFC\uC5D0 \uB9E4\uB2EC\uB9AC\uAE30\uBCF4\uB2E4 \uC5EC\uC720 \uC788\uAC8C \uD55C \uC8FC\uB97C \uBCF4\uB0B4 \uBCF4\uC138\uC694." };
  var pad = (n) => String(n).padStart(2, "0");
  function localIso(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }
  function weekRange(date) {
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const day = (start.getDay() + 6) % 7;
    start.setDate(start.getDate() - day);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    return { start, end, key: localIso(start), label: `${start.getFullYear()}.${pad(start.getMonth() + 1)}.${pad(start.getDate())} ~ ${end.getFullYear()}.${pad(end.getMonth() + 1)}.${pad(end.getDate())}` };
  }
  function hash(text) {
    let h = 2166136261;
    for (const char of text) {
      h ^= char.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function randomFrom(seed) {
    let state = seed >>> 0;
    return () => {
      state += 1831565813;
      let t = state;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function formatDate(date) {
    return `${date.getFullYear()}\uB144 ${date.getMonth() + 1}\uC6D4 ${date.getDate()}\uC77C`;
  }
  function objectParticle(word) {
    const last = Array.from(word).at(-1) || "";
    const code = last.charCodeAt(0);
    return code >= 44032 && code <= 55203 && (code - 44032) % 28 !== 0 ? "\uC744" : "\uB97C";
  }
  function buildWeeklyLotto(profile, now = /* @__PURE__ */ new Date(), drawIndex = 0) {
    const { start, end, key, label } = weekRange(now);
    let elements = { \uBAA9: 1, \uD654: 1, \uD1A0: 1, \uAE08: 1, \uC218: 1 }, dayMaster = null, hasChart = false;
    if (profile?.birthISO && /^\d{4}-\d{2}-\d{2}$/.test(profile.birthISO)) {
      try {
        const timeKnown = Boolean(profile.time && profile.time !== "\uC2DC\uAC04 \uBAA8\uB984");
        const chart = calculateSaju({ birthISO: profile.birthISO, time: timeKnown ? profile.time : "00:00", timeKnown, calendar: profile.calendar || "\uC591\uB825", gender: profile.gender, birthPlace: profile.birthPlace || "seoul" });
        elements = chart.elements;
        dayMaster = chart.dayMaster;
        hasChart = true;
      } catch {
      }
    }
    const sums = ELEMENTS2.map((element2) => [element2, elements[element2] || 0]);
    const [element, count] = [...sums].sort((a, b) => b[1] - a[1])[0];
    const seed = hash(`${profile?.birthISO || "guest"}|${JSON.stringify(elements)}|${key}|${drawIndex}`);
    const random = randomFrom(seed), pool = Array.from({ length: 45 }, (_, i) => i + 1);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const numbers = pool.slice(0, 6).sort((a, b) => a - b), bonus = pool[6];
    const score = Math.max(52, Math.min(91, 66 + count * 4 + Math.round(random() * 12) - 4));
    const weekdays = ["\uC6D4\uC694\uC77C", "\uD654\uC694\uC77C", "\uC218\uC694\uC77C", "\uBAA9\uC694\uC77C", "\uAE08\uC694\uC77C", "\uD1A0\uC694\uC77C", "\uC77C\uC694\uC77C"];
    const weekDay = weekdays[Math.floor(random() * weekdays.length)];
    const hour = TWELVE_HOURS[Math.floor(random() * TWELVE_HOURS.length)];
    const direction = ELEMENT_DIRECTION[element];
    const keywords = KEYWORDS[element].map((word, i) => i === 1 && count <= 1 ? "\uC791\uC740 \uD750\uB984 \uD655\uC778" : word);
    const summary = score >= 80 ? "\uC791\uC740 \uD750\uB984\uC744 \uAC00\uBCCD\uAC8C \uD655\uC778\uD558\uAE30 \uC88B\uC740 \uD55C \uC8FC\uC608\uC694." : score >= 68 ? "\uAE30\uB300\uB294 \uB0AE\uCD94\uACE0 \uC7AC\uBBF8\uB294 \uB354\uD574 \uBCF4\uAE30 \uC88B\uC740 \uD55C \uC8FC\uC608\uC694." : "\uACB0\uACFC\uBCF4\uB2E4 \uAC00\uBCBC\uC6B4 \uAE30\uBD84 \uC804\uD658\uC5D0 \uC758\uBBF8\uB97C \uB450\uBA74 \uC88B\uC740 \uD55C \uC8FC\uC608\uC694.";
    const keyword = KEYWORDS[element][0];
    const interpretation = `\uC774\uBC88 \uC8FC\uC758 \uCD94\uCC9C \uC22B\uC790\uB294 ${key}\uC640 ${element} \uAE30\uC6B4(${count}\uAC1C)\uC744 \uBC14\uD0D5\uC73C\uB85C \uC7AC\uBBF8 \uC0BC\uC544 \uC870\uD569\uD588\uC5B4\uC694. ${NOTES[element]} ${dayMaster ? `\uC77C\uAC04 ${dayMaster.hanja}(${dayMaster.hangul})\uC758 \uC131\uD5A5\uB3C4 \uD568\uAED8 \uCC38\uACE0\uD588\uC73C\uBA70,` : ""} ${element} \uAE30\uC6B4\uC774 \uB450\uB4DC\uB7EC\uC9C4 \uD750\uB984\uC774\uB77C ${keyword}${objectParticle(keyword)} \uC774\uBC88 \uC8FC\uC758 \uD0A4\uC6CC\uB4DC\uB85C \uACE8\uB790\uC2B5\uB2C8\uB2E4. \uBC88\uD638\uC640 \uD0A4\uC6CC\uB4DC\uB294 \uC0C1\uC9D5\uC801\uC778 \uCC38\uACE0 \uCF58\uD150\uCE20\uB85C \uC990\uACA8 \uC8FC\uC138\uC694.`;
    const points = [{ title: "\uD589\uC6B4\uC758 \uC694\uC77C", value: weekDay }, { title: "\uD589\uC6B4\uC758 \uC2DC\uAC04\uB300", value: `${hour.name} (${hour.range})` }, { title: "\uD589\uC6B4\uC758 \uC0C9\uC0C1", value: ELEMENT_COLOR[element] }, { title: "\uD589\uC6B4\uC758 \uBC29\uD5A5", value: direction }];
    const tip = element === "\uD1A0" ? "\uC815\uD574 \uB454 \uC608\uC0B0\uACFC \uBC94\uC704 \uC548\uC5D0\uC11C \uAC00\uBCCD\uAC8C \uC990\uACA8 \uBCF4\uC138\uC694." : element === "\uAE08" ? "\uBC88\uD638\uB97C \uACE0\uB978 \uB4A4\uC5D0\uB294 \uC5EC\uB7EC \uBC88 \uBC14\uAFB8\uAE30\uBCF4\uB2E4 \uCC98\uC74C \uC815\uD55C \uAE30\uC900\uC744 \uC9C0\uCF1C \uBCF4\uC138\uC694." : element === "\uC218" ? "\uACB0\uACFC\uB97C \uBBF8\uB9AC \uB2E8\uC815\uD558\uC9C0 \uB9D0\uACE0 \uD55C \uC8FC\uC758 \uC791\uC740 \uC990\uAC70\uC6C0\uC73C\uB85C \uB0A8\uACA8 \uB450\uC138\uC694." : "\uAD6C\uB9E4 \uC5EC\uBD80\uC640 \uAE08\uC561\uC740 \uC5EC\uC720 \uC790\uAE08 \uC548\uC5D0\uC11C \uD3B8\uC548\uD558\uAC8C \uACB0\uC815\uD574 \uBCF4\uC138\uC694.";
    return { week: { key, label, start: formatDate(start), end: formatDate(end) }, score, summary, numbers, bonus, element, count, dayMaster, hasChart, keywords, interpretation, points, tip };
  }

  // src/dream.js
  var DREAMS = {
    \uBB3C: { fortune: "\uAE38\uBABD", keywords: ["\uC7AC\uBB3C\uC6B4\uC0C1\uC2B9", "\uC0C8\uB85C\uC6B4\uD750\uB984", "\uAC10\uC815\uC758\uC815\uD654", "\uAE30\uD68C\uD655\uB300"], summary: "\uBB3C\uC740 \uAC10\uC815\uACFC \uC0DD\uD65C\uC758 \uD750\uB984\uC744 \uC0C1\uC9D5\uD558\uB294 \uACBD\uC6B0\uAC00 \uB9CE\uC544\uC694. \uB9D1\uACE0 \uB109\uB109\uD55C \uBB3C\uC774\uC5C8\uB2E4\uBA74 \uAE30\uD68C\uAC00 \uCC28\uBD84\uD788 \uB113\uC5B4\uC9C0\uB294 \uC758\uBBF8\uB85C, \uD0C1\uD558\uAC70\uB098 \uB118\uCE58\uB294 \uBB3C\uC774\uC5C8\uB2E4\uBA74 \uB9C8\uC74C\uACFC \uC77C\uC815\uC744 \uC815\uB3C8\uD558\uB77C\uB294 \uC2E0\uD638\uB85C \uC0B4\uD3B4\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.", scenarios: [["\uB9D1\uACE0 \uAC00\uB4DD\uD55C \uBB3C", "\uB9C8\uC74C\uC774 \uB9D1\uC544\uC9C0\uACE0 \uC5EC\uC720\uAC00 \uC0DD\uAE30\uB294 \uD750\uB984\uC73C\uB85C \uD480\uC774\uD569\uB2C8\uB2E4. \uB4E4\uC5B4\uC624\uB294 \uC81C\uC548\uC774\uB098 \uC791\uC740 \uAE30\uD68C\uB97C \uCC28\uBD84\uD788 \uC0B4\uD3B4\uBCF4\uC138\uC694."], ["\uBB3C\uC5D0\uC11C \uD5E4\uC5C4\uCE58\uB294 \uAFC8", "\uC8FC\uBCC0\uC758 \uB3C4\uC6C0\uC744 \uBC1B\uAC70\uB098 \uB0AF\uC120 \uD658\uACBD\uC5D0 \uC801\uC751\uD558\uB294 \uACFC\uC815\uC744 \uB098\uD0C0\uB0BC \uC218 \uC788\uC5B4\uC694. \uC11C\uB450\uB974\uC9C0 \uC54A\uACE0 \uC6C0\uC9C1\uC774\uBA74 \uC790\uC2E0\uB9CC\uC758 \uB9AC\uB4EC\uC744 \uCC3E\uAE30 \uC88B\uC2B5\uB2C8\uB2E4."], ["\uD750\uB974\uB294 \uBB3C\uC744 \uB9C8\uC2DC\uB294 \uAFC8", "\uC313\uC600\uB358 \uACE0\uBBFC\uC774 \uD480\uB9AC\uACE0 \uD544\uC694\uD55C \uC815\uBCF4\uB97C \uC5BB\uB294 \uC0C1\uC9D5\uC73C\uB85C \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uB9C8\uC74C\uC5D0 \uAC78\uB9B0 \uC77C\uC744 \uB300\uD654\uB85C \uB098\uB220 \uBCF4\uC138\uC694."], ["\uD0C1\uD55C \uBB3C\uC774\uB098 \uD759\uD0D5\uBB3C", "\uC7A0\uC2DC \uD63C\uC120\uC774 \uC0DD\uAE38 \uC218 \uC788\uC73C\uB2C8 \uC911\uC694\uD55C \uACB0\uC815\uC740 \uD55C \uBC88 \uB354 \uD655\uC778\uD558\uB77C\uB294 \uC758\uBBF8\uB85C \uCC38\uACE0\uD574 \uBCF4\uC138\uC694."]], related: ["\uBC14\uB2E4", "\uAC15\uBB3C", "\uBE44", "\uD30C\uB3C4", "\uC0D8\uBB3C"], action: "\uB9C8\uC74C\uC5D0 \uAC78\uB9AC\uB294 \uC77C\uC744 \uD55C \uAC00\uC9C0\uC529 \uC801\uC5B4 \uC815\uB9AC\uD558\uACE0, \uC911\uC694\uD55C \uC120\uD0DD\uC740 \uCDA9\uBD84\uD788 \uD655\uC778\uD55C \uB4A4 \uACB0\uC815\uD574 \uBCF4\uC138\uC694." },
    \uAF43: { fortune: "\uAE38\uBABD", keywords: ["\uC778\uC5F0\uC6B4", "\uAE30\uC05C\uC18C\uC2DD", "\uB9E4\uB825\uBC1C\uACAC", "\uC0C8\uB85C\uC6B4\uC2DC\uC791"], summary: "\uAF43\uC740 \uAD00\uACC4\uC758 \uC628\uAE30\uC640 \uD53C\uC5B4\uB098\uB294 \uAC00\uB2A5\uC131\uC744 \uC0C1\uC9D5\uD569\uB2C8\uB2E4. \uAF43\uC774 \uC2F1\uC2F1\uD558\uACE0 \uC544\uB984\uB2E4\uC6E0\uB2E4\uBA74 \uBC18\uAC00\uC6B4 \uC18C\uC2DD\uC774\uB098 \uAD00\uACC4\uC758 \uC9C4\uC804\uC744 \uAE30\uB300\uD574 \uBCFC \uB9CC\uD558\uACE0, \uC2DC\uB4E4\uC5C8\uB2E4\uBA74 \uC7A0\uC2DC \uC790\uC2E0\uC744 \uB3CC\uBCFC \uB54C\uB85C \uC77D\uC744 \uC218 \uC788\uC5B4\uC694.", scenarios: [["\uAF43\uC774 \uD65C\uC9DD \uD53C\uB294 \uAFC8", "\uB178\uB825\uD574 \uC628 \uC77C\uC774 \uB208\uC5D0 \uB744\uAC70\uB098 \uBC18\uAC00\uC6B4 \uC18C\uC2DD\uC774 \uCC3E\uC544\uC624\uB294 \uD750\uB984\uC744 \uC0C1\uC9D5\uD560 \uC218 \uC788\uC5B4\uC694."], ["\uAF43\uB2E4\uBC1C\uC744 \uBC1B\uB294 \uAFC8", "\uC8FC\uBCC0\uC758 \uD638\uC758\uC640 \uC778\uC815\uC744 \uBC1B\uB294 \uC758\uBBF8\uB85C \uD480\uC774\uD569\uB2C8\uB2E4. \uACE0\uB9C8\uC6B4 \uB9C8\uC74C\uC744 \uD45C\uD604\uD558\uBA74 \uAD00\uACC4\uAC00 \uB354 \uB530\uB73B\uD574\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4."], ["\uAF43\uC744 \uC2EC\uAC70\uB098 \uAC00\uAFB8\uB294 \uAFC8", "\uC2DC\uAC04\uC744 \uB4E4\uC778 \uC77C\uC774 \uCC28\uADFC\uCC28\uADFC \uC790\uB9AC \uC7A1\uB294 \uBAA8\uC2B5\uC73C\uB85C \uBCFC \uC218 \uC788\uC5B4\uC694. \uC870\uAE09\uD574\uD558\uC9C0 \uB9D0\uACE0 \uAFB8\uC900\uD788 \uB3CC\uBD10 \uC8FC\uC138\uC694."], ["\uC2DC\uB4E0 \uAF43\uC744 \uBCF4\uB294 \uAFC8", "\uAE30\uB300\uAC00 \uB0AE\uC544\uC9C0\uAC70\uB098 \uD53C\uB85C\uAC00 \uC313\uC778 \uC0C1\uD0DC\uB97C \uB3CC\uC544\uBCF4\uB77C\uB294 \uC758\uBBF8\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uCDA9\uBD84\uD788 \uC26C\uBA70 \uC6B0\uC120\uC21C\uC704\uB97C \uC870\uC815\uD574 \uBCF4\uC138\uC694."]], related: ["\uB098\uBB34", "\uC815\uC6D0", "\uB098\uBE44", "\uD5A5\uAE30", "\uC5F4\uB9E4"], action: "\uACE0\uB9C8\uC6E0\uB358 \uC0AC\uB78C\uC5D0\uAC8C \uC548\uBD80\uB97C \uC804\uD558\uAC70\uB098, \uBBF8\uB904 \uB454 \uC791\uC740 \uACC4\uD68D\uC744 \uC2DC\uC791\uD574 \uBCF4\uC138\uC694." },
    \uB3FC\uC9C0: { fortune: "\uAE38\uBABD", keywords: ["\uC7AC\uBB3C\uAE30\uD68C", "\uD48D\uC694\uB85C\uC6B4\uD750\uB984", "\uC2E4\uC18D\uC788\uB294\uC120\uD0DD", "\uB73B\uBC16\uC758\uB3C4\uC6C0"], summary: "\uB3FC\uC9C0\uB294 \uC804\uD1B5\uC801\uC73C\uB85C \uD48D\uC694\uC640 \uC2E4\uC18D\uC744 \uC0C1\uC9D5\uD558\uB294 \uB3D9\uBB3C\uB85C \uC5EC\uACA8\uC9D1\uB2C8\uB2E4. \uAFC8\uC18D \uBD84\uC704\uAE30\uAC00 \uD3B8\uC548\uD558\uACE0 \uC0DD\uC0DD\uD588\uB2E4\uBA74 \uAE30\uD68C\uAC00 \uB4E4\uC5B4\uC624\uB294 \uD750\uB984\uC73C\uB85C \uC77D\uC744 \uC218 \uC788\uC9C0\uB9CC, \uBB34\uB9AC\uD55C \uC9C0\uCD9C\uC774\uB098 \uD655\uC815\uC801\uC778 \uAE30\uB300\uBCF4\uB2E4 \uD604\uC2E4\uC801\uC778 \uC810\uAC80\uC774 \uC911\uC694\uD574\uC694.", scenarios: [["\uB3FC\uC9C0\uAC00 \uC9D1\uC73C\uB85C \uB4E4\uC5B4\uC624\uB294 \uAFC8", "\uAC00\uC815\uC774\uB098 \uC77C\uC5D0 \uBC18\uAC00\uC6B4 \uAE30\uD68C\uAC00 \uCC3E\uC544\uC624\uB294 \uC0C1\uC9D5\uC73C\uB85C \uD480\uC774\uD569\uB2C8\uB2E4. \uC81C\uC548\uC774 \uC788\uB2E4\uBA74 \uC870\uAC74\uC744 \uAF3C\uAF3C\uD788 \uC0B4\uD3B4\uBCF4\uC138\uC694."], ["\uB3FC\uC9C0\uB97C \uBCF4\uB294 \uAFC8", "\uC2E4\uC18D\uC744 \uCC59\uAE30\uAC70\uB098 \uB3C4\uC6C0\uC744 \uC5BB\uB294 \uD750\uB984\uC744 \uB098\uD0C0\uB0BC \uC218 \uC788\uC5B4\uC694. \uC8FC\uBCC0\uC758 \uC815\uBCF4\uB97C \uC798 \uB4E3\uACE0 \uD65C\uC6A9\uD574 \uBCF4\uC138\uC694."], ["\uB3FC\uC9C0\uB97C \uB193\uCE58\uAC70\uB098 \uCAD3\uB294 \uAFC8", "\uAE30\uD68C\uB97C \uC11C\uB450\uB974\uB2E4 \uB193\uCE60 \uC218 \uC788\uB2E4\uB294 \uB9C8\uC74C\uC758 \uBC18\uC601\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBAA9\uD45C\uC640 \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uB9AC\uD574 \uBCF4\uC138\uC694."], ["\uC544\uD508 \uB3FC\uC9C0\uB098 \uBD88\uD3B8\uD55C \uC7A5\uBA74", "\uB3C8\uACFC \uC5D0\uB108\uC9C0\uAC00 \uC0C8\uB294 \uACF3\uC744 \uC0B4\uD3B4\uBCF4\uB77C\uB294 \uC2E0\uD638\uB85C \uCC38\uACE0\uD560 \uC218 \uC788\uC5B4\uC694. \uD544\uC694\uD55C \uC9C0\uCD9C\uC778\uC9C0 \uD55C \uBC88 \uB354 \uD655\uC778\uD574 \uBCF4\uC138\uC694."]], related: ["\uBCF5", "\uAE08\uD654", "\uACE1\uC2DD", "\uC800\uAE08\uD1B5", "\uAC00\uCD95"], action: "\uC88B\uC740 \uAE30\uD68C\uB97C \uAE30\uB300\uD558\uB418 \uC9C0\uCD9C \uACC4\uD68D\uACFC \uACC4\uC57D \uC870\uAC74\uC744 \uD655\uC778\uD574 \uC2E4\uC18D\uC744 \uC9C0\uCF1C \uBCF4\uC138\uC694." },
    \uBC40: { fortune: "\uD3C9\uBABD", keywords: ["\uBCC0\uD654\uC758\uC870\uC9D0", "\uC9C1\uAC10\uC810\uAC80", "\uC9D1\uC911\uB825", "\uAD00\uACC4\uC758\uACBD\uACC4"], summary: "\uBC40\uC740 \uBCC0\uD654\uC640 \uAE34\uC7A5, \uBCF8\uB2A5\uC801\uC778 \uACBD\uACC4\uC2EC\uC744 \uD568\uAED8 \uC0C1\uC9D5\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uAFC8\uC5D0\uC11C \uB290\uB080 \uAC10\uC815\uC774 \uB450\uB824\uC6C0\uC774\uC5C8\uB294\uC9C0 \uD638\uAE30\uC2EC\uC774\uC5C8\uB294\uC9C0 \uB3CC\uC544\uBCF4\uBA74 \uD604\uC7AC\uC758 \uACE0\uBBFC\uC744 \uC774\uD574\uD558\uB294 \uB2E8\uC11C\uAC00 \uB420 \uC218 \uC788\uC5B4\uC694.", scenarios: [["\uBC40\uC774 \uC870\uC6A9\uD788 \uC9C0\uB098\uAC00\uB294 \uAFC8", "\uC8FC\uBCC0 \uBCC0\uD654\uB97C \uC54C\uC544\uCC28\uB9AC\uACE0 \uB300\uC751\uD560 \uC900\uBE44\uAC00 \uB418\uC5B4 \uC788\uB2E4\uB294 \uB73B\uC73C\uB85C \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4."], ["\uBC40\uC5D0\uAC8C \uBB3C\uB9AC\uB294 \uAFC8", "\uAC15\uD55C \uC790\uADF9\uC774\uB098 \uC911\uC694\uD55C \uC804\uD658\uC744 \uACBD\uD5D8\uD558\uB294 \uB9C8\uC74C\uC744 \uBC18\uC601\uD560 \uC218 \uC788\uC5B4\uC694. \uC2E4\uC81C \uC0C1\uD669\uC740 \uCC28\uBD84\uD788 \uD655\uC778\uD574 \uBCF4\uC138\uC694."], ["\uBC40\uC744 \uD53C\uD558\uAC70\uB098 \uC228\uB294 \uAFC8", "\uBBF8\uB904 \uB454 \uB300\uD654\uB098 \uBD80\uB2F4\uC2A4\uB7EC\uC6B4 \uC77C\uC744 \uC0B4\uD3B4\uBCF4\uB77C\uB294 \uC2E0\uD638\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC791\uC740 \uB2E8\uACC4\uB85C \uB9C8\uC8FC\uD574 \uBCF4\uC138\uC694."], ["\uBC40\uC744 \uBC14\uB77C\uBCF4\uBA70 \uD3B8\uC548\uD55C \uAFC8", "\uC9C1\uAC10\uACFC \uC9D1\uC911\uB825\uC774 \uC0B4\uC544\uB098\uB294 \uC2DC\uAE30\uB85C \uD574\uC11D\uD560 \uC218 \uC788\uC5B4\uC694. \uC911\uC694\uD55C \uC815\uBCF4\uB294 \uAE30\uB85D\uD574 \uD65C\uC6A9\uD574 \uBCF4\uC138\uC694."]], related: ["\uC232", "\uD5C8\uBB3C", "\uB3C4\uB9C8\uBC40", "\uD480\uBC2D", "\uB2EC"], action: "\uBD88\uD3B8\uD55C \uAC10\uC815\uC774 \uB0A8\uC558\uB2E4\uBA74 \uC6D0\uC778\uC744 \uC801\uC5B4 \uBCF4\uACE0, \uAE09\uD558\uAC8C \uACB0\uB860 \uB0B4\uB9AC\uAE30\uBCF4\uB2E4 \uD655\uC778 \uAC00\uB2A5\uD55C \uC0AC\uC2E4\uBD80\uD130 \uC0B4\uD3B4\uBCF4\uC138\uC694." },
    \uBD88: { fortune: "\uC8FC\uC758", keywords: ["\uC5F4\uC815\uC870\uC808", "\uC18D\uB3C4\uC810\uAC80", "\uC5D0\uB108\uC9C0\uAD00\uB9AC", "\uAC10\uC815\uD658\uAE30"], summary: "\uBD88\uC740 \uC5F4\uC815\uACFC \uCD94\uC9C4\uB825, \uB54C\uB85C\uB294 \uACFC\uC5F4\uB41C \uAC10\uC815\uC744 \uC0C1\uC9D5\uD569\uB2C8\uB2E4. \uBC1D\uACE0 \uB530\uB73B\uD55C \uBD88\uC740 \uC758\uC695\uACFC \uD65C\uB825\uC73C\uB85C, \uC704\uD611\uC801\uC774\uAC70\uB098 \uBC88\uC9C0\uB294 \uBD88\uC740 \uC18D\uB3C4\uC640 \uC5D0\uB108\uC9C0\uB97C \uC870\uC808\uD560 \uD544\uC694\uB85C \uC0B4\uD3B4\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.", scenarios: [["\uB530\uB73B\uD55C \uBD88\uBE5B\uC744 \uBCF4\uB294 \uAFC8", "\uB9C8\uC74C\uC758 \uC758\uC695\uC774 \uC0B4\uC544\uB098\uAC70\uB098 \uB3C4\uC6C0\uC744 \uC5BB\uB294 \uD750\uB984\uC744 \uC758\uBBF8\uD560 \uC218 \uC788\uC5B4\uC694. \uACC4\uD68D\uC744 \uAD6C\uCCB4\uC801\uC778 \uD589\uB3D9\uC73C\uB85C \uC62E\uACA8 \uBCF4\uC138\uC694."], ["\uBD88\uC774 \uD06C\uAC8C \uBC88\uC9C0\uB294 \uAFC8", "\uC77C\uC774\uB098 \uAC10\uC815\uC774 \uACFC\uC5F4\uB41C \uC0C1\uD0DC\uB97C \uB3CC\uC544\uBCF4\uB77C\uB294 \uC758\uBBF8\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC6B0\uC120\uC21C\uC704\uB97C \uC904\uC774\uACE0 \uC26C\uB294 \uD2C8\uC744 \uB9C8\uB828\uD574 \uBCF4\uC138\uC694."], ["\uBD88\uC744 \uB044\uB294 \uAFC8", "\uBCF5\uC7A1\uD55C \uC0C1\uD669\uC744 \uC815\uB9AC\uD558\uACE0 \uAC08\uB4F1\uC744 \uAC00\uB77C\uC549\uD788\uB824\uB294 \uB9C8\uC74C\uC744 \uBC18\uC601\uD560 \uC218 \uC788\uC5B4\uC694. \uB300\uD654\uB294 \uCC28\uBD84\uD55C \uC2DC\uC810\uC744 \uACE8\uB77C \uBCF4\uC138\uC694."], ["\uBD88\uC5D0 \uB370\uC774\uAC70\uB098 \uB2E4\uCE58\uB294 \uAFC8", "\uBB34\uB9AC\uD55C \uC77C\uC815\uC774\uB098 \uC608\uBBFC\uD55C \uAD00\uACC4\uC5D0\uC11C \uAC70\uB9AC\uB97C \uC870\uC815\uD558\uB77C\uB294 \uC2E0\uD638\uB85C \uCC38\uACE0\uD574 \uBCF4\uC138\uC694."]], related: ["\uCD1B\uBD88", "\uC5F0\uAE30", "\uD587\uBE5B", "\uB09C\uB85C", "\uC7AC"], action: "\uC624\uB298 \uC77C\uC815\uC5D0 \uC9E7\uC740 \uD734\uC2DD \uC2DC\uAC04\uC744 \uB123\uACE0, \uAC10\uC815\uC774 \uC55E\uC124 \uB54C\uB294 \uB2F5\uC744 \uC7A0\uC2DC \uBBF8\uB904 \uBCF4\uC138\uC694." },
    \uC9D1: { fortune: "\uD3C9\uBABD", keywords: ["\uC0DD\uD65C\uAE30\uBC18", "\uC548\uC815\uAC10", "\uB0B4\uBA74\uC810\uAC80", "\uC815\uB9AC\uC758\uC2DC\uAC04"], summary: "\uC9D1\uC740 \uB098\uB97C \uD3B8\uC548\uD558\uAC8C \uD558\uB294 \uAE30\uBC18\uACFC \uB0B4\uBA74\uC758 \uC0C1\uD0DC\uB97C \uC0C1\uC9D5\uD569\uB2C8\uB2E4. \uC775\uC219\uD558\uACE0 \uBC1D\uC740 \uC9D1\uC740 \uC548\uC815\uAC10\uC744, \uB0AF\uC124\uAC70\uB098 \uC5B4\uC218\uC120\uD55C \uC9D1\uC740 \uC0DD\uD65C\uC758 \uBCC0\uD654\uB098 \uC815\uB9AC\uAC00 \uD544\uC694\uD55C \uB9C8\uC74C\uC744 \uBE44\uCD9C \uC218 \uC788\uC5B4\uC694.", scenarios: [["\uC0C8\uC9D1\uC73C\uB85C \uC774\uC0AC\uD558\uB294 \uAFC8", "\uC0DD\uD65C\uC758 \uC0C8\uB85C\uC6B4 \uAD6D\uBA74\uC744 \uC900\uBE44\uD558\uB294 \uB9C8\uC74C\uC744 \uB098\uD0C0\uB0BC \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBC14\uAFB8\uACE0 \uC2F6\uC740 \uC810\uC744 \uC791\uC740 \uACC4\uD68D\uC73C\uB85C \uB098\uB220 \uBCF4\uC138\uC694."], ["\uC9D1\uC744 \uCCAD\uC18C\uD558\uB294 \uAFC8", "\uBCF5\uC7A1\uD55C \uC0DD\uAC01\uACFC \uAD00\uACC4\uB97C \uC815\uB3C8\uD558\uB824\uB294 \uD750\uB984\uC73C\uB85C \uD480\uC774\uD569\uB2C8\uB2E4. \uBBF8\uB904 \uB454 \uC77C \uD558\uB098\uB97C \uB05D\uB0B4 \uBCF4\uC138\uC694."], ["\uC9D1\uC744 \uCC3E\uC9C0 \uBABB\uD558\uB294 \uAFC8", "\uBC29\uD5A5\uC744 \uC815\uD558\uAE30 \uC5B4\uB824\uC6B4 \uB9C8\uC74C\uC774 \uBC18\uC601\uB410\uC744 \uC218 \uC788\uC5B4\uC694. \uB2F9\uC7A5 \uC911\uC694\uD55C \uC120\uD0DD\uACFC \uB098\uC911\uC5D0 \uD574\uB3C4 \uB418\uB294 \uC77C\uC744 \uB098\uB220 \uBCF4\uC138\uC694."], ["\uC9D1\uC774 \uBC1D\uACE0 \uD3B8\uC548\uD55C \uAFC8", "\uC815\uC11C\uC801 \uC548\uC815\uACFC \uC8FC\uBCC0\uC758 \uC9C0\uC9C0\uB97C \uB290\uB07C\uB294 \uC2DC\uAE30\uB85C \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uACFC \uC2DC\uAC04\uC744 \uBCF4\uB0B4 \uBCF4\uC138\uC694."]], related: ["\uBC29", "\uBB38", "\uC5F4\uC1E0", "\uAC00\uC871", "\uC815\uC6D0"], action: "\uC0DD\uD65C \uACF5\uAC04\uC774\uB098 \uC77C\uC815 \uC911 \uD55C \uACF3\uB9CC \uAC00\uBCCD\uAC8C \uC815\uB9AC\uD574 \uB9C8\uC74C\uC758 \uC5EC\uC720\uB97C \uB9CC\uB4E4\uC5B4 \uBCF4\uC138\uC694." },
    \uAE38: { fortune: "\uD3C9\uBABD", keywords: ["\uBC29\uD5A5\uD0D0\uC0C9", "\uC120\uD0DD\uC758\uC21C\uAC04", "\uC0C8\uB85C\uC6B4\uACBD\uD5D8", "\uD55C\uAC78\uC74C\uC529"], summary: "\uAE38\uC740 \uC120\uD0DD\uACFC \uC774\uB3D9, \uC55E\uC73C\uB85C \uB098\uC544\uAC00\uB294 \uACFC\uC815\uC744 \uC0C1\uC9D5\uD569\uB2C8\uB2E4. \uAE38\uC774 \uB610\uB837\uD558\uACE0 \uD3B8\uC548\uD588\uB2E4\uBA74 \uBAA9\uD45C\uAC00 \uAD6C\uCCB4\uD654\uB418\uB294 \uD750\uB984\uC73C\uB85C, \uB9C9\uD788\uAC70\uB098 \uD5E4\uB9F8\uB2E4\uBA74 \uC7A0\uC2DC \uBC29\uD5A5\uC744 \uC810\uAC80\uD560 \uB54C\uB85C \uC77D\uC5B4 \uBCF4\uC138\uC694.", scenarios: [["\uB113\uACE0 \uD658\uD55C \uAE38\uC744 \uAC77\uB294 \uAFC8", "\uACC4\uD68D\uC774 \uC21C\uC870\uB86D\uAC8C \uC815\uB9AC\uB418\uB294 \uB9C8\uC74C\uC744 \uBC18\uC601\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC9C0\uAE08 \uD560 \uC218 \uC788\uB294 \uD55C \uAC78\uC74C\uC744 \uC2DC\uC791\uD574 \uBCF4\uC138\uC694."], ["\uAC08\uB9BC\uAE38\uC5D0\uC11C \uACE0\uBBFC\uD558\uB294 \uAFC8", "\uC120\uD0DD\uC5D0 \uB300\uD55C \uBD80\uB2F4\uC774 \uCEE4\uC84C\uB2E4\uB294 \uB73B\uC77C \uC218 \uC788\uC5B4\uC694. \uC911\uC694\uD55C \uAE30\uC900\uC744 \uB450\uC138 \uAC00\uC9C0\uB85C \uC881\uD600 \uBCF4\uC138\uC694."], ["\uAE38\uC744 \uC783\uAC70\uB098 \uD5E4\uB9E4\uB294 \uAFC8", "\uC815\uBCF4\uAC00 \uBD80\uC871\uD558\uAC70\uB098 \uD53C\uB85C\uAC00 \uC313\uC600\uB294\uC9C0 \uB3CC\uC544\uBCF4\uB77C\uB294 \uC2E0\uD638\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uB3C4\uC6C0\uC744 \uC694\uCCAD\uD574\uB3C4 \uAD1C\uCC2E\uC2B5\uB2C8\uB2E4."], ["\uC624\uB974\uB9C9\uAE38\uC744 \uAC77\uB294 \uAFC8", "\uB178\uB825\uACFC \uC778\uB0B4\uAC00 \uD544\uC694\uD55C \uACFC\uC815\uC744 \uC0C1\uC9D5\uD560 \uC218 \uC788\uC5B4\uC694. \uC18D\uB3C4\uB97C \uC870\uC808\uD558\uBA70 \uC791\uC740 \uC131\uCDE8\uB97C \uD655\uC778\uD574 \uBCF4\uC138\uC694."]], related: ["\uB2E4\uB9AC", "\uAE30\uCC28", "\uBB38", "\uC0B0", "\uC9C0\uB3C4"], action: "\uC120\uD0DD\uC9C0\uB97C \uBAA8\uB450 \uD574\uACB0\uD558\uB824 \uD558\uC9C0 \uB9D0\uACE0, \uC624\uB298 \uACB0\uC815\uD560 \uD55C \uAC00\uC9C0\uBD80\uD130 \uC815\uB9AC\uD574 \uBCF4\uC138\uC694." }
  };
  var ELEMENTS3 = ["\uBAA9", "\uD654", "\uD1A0", "\uAE08", "\uC218"];
  function stableHash(text) {
    let h = 2166136261;
    for (const char of text) {
      h ^= char.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function findDream(word) {
    const key = Object.keys(DREAMS).find((term) => word.includes(term));
    return key ? { key, ...DREAMS[key] } : { key: word, fortune: "\uD3C9\uBABD", keywords: ["\uB9C8\uC74C\uC758\uBC18\uC601", "\uC0C8\uB85C\uC6B4\uD750\uB984", "\uC0C1\uD669\uC0B4\uD53C\uAE30"], summary: `\u2018${word}\u2019\uC740 \uCD5C\uADFC\uC758 \uAD00\uC2EC\uC774\uB098 \uAE30\uC5B5, \uAC10\uC815\uC774 \uAFC8\uC5D0 \uB098\uD0C0\uB09C \uC0C1\uC9D5\uC73C\uB85C \uC0B4\uD3B4\uBCFC \uC218 \uC788\uC5B4\uC694. \uAFC8\uC18D \uBD84\uC704\uAE30\uC640 \uD568\uAED8 \uB5A0\uC624\uB978 \uC0DD\uAC01\uC744 \uB3CC\uC544\uBCF4\uBA74 \uC9C0\uAE08 \uB9C8\uC74C\uC774 \uC6D0\uD558\uB294 \uAC83\uC744 \uC54C\uC544\uCC28\uB9AC\uB294 \uB370 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4. \uC88B\uC740 \uC9D5\uC870\uB098 \uB098\uC05C \uC608\uACE0\uB85C \uB2E8\uC815\uD558\uAE30\uBCF4\uB2E4 \uD604\uC7AC\uC758 \uC0C1\uD669\uC744 \uBE44\uCD94\uB294 \uC774\uC57C\uAE30\uB85C \uBC1B\uC544\uB4E4\uC5EC \uBCF4\uC138\uC694.`, scenarios: [[`\u2018${word}\u2019\uC774 \uC120\uBA85\uD558\uACE0 \uD3B8\uC548\uD588\uB358 \uAFC8`, `\uB9C8\uC74C\uC774 \uADF8 \uB300\uC0C1\uC5D0 \uAD00\uC2EC\uC744 \uB450\uACE0 \uC788\uAC70\uB098 \uAE0D\uC815\uC801\uC778 \uAE30\uB300\uB97C \uD488\uACE0 \uC788\uC744 \uC218 \uC788\uC5B4\uC694. \uADF8 \uAD00\uC2EC\uC744 \uD604\uC2E4\uC5D0\uC11C \uC791\uAC8C \uC2E4\uCC9C\uD574 \uBCF4\uC138\uC694.`], [`\u2018${word}\u2019\uC774 \uB0AF\uC124\uAC70\uB098 \uBA40\uAC8C \uB290\uAEF4\uC9C4 \uAFC8`, `\uC0C8\uB85C\uC6B4 \uC0C1\uD669\uC744 \uC55E\uB450\uACE0 \uC870\uC2EC\uC2A4\uB7EC\uC6B4 \uB9C8\uC74C\uC774 \uBC18\uC601\uB410\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC11C\uB450\uB974\uC9C0 \uB9D0\uACE0 \uD544\uC694\uD55C \uC815\uBCF4\uB97C \uD655\uC778\uD574 \uBCF4\uC138\uC694.`], [`\u2018${word}\u2019\uACFC \uB204\uAD70\uAC00 \uD568\uAED8\uD55C \uAFC8`, `\uAD00\uACC4 \uC18D\uC5D0\uC11C \uB098\uB204\uACE0 \uC2F6\uC740 \uAC10\uC815\uC774\uB098 \uB300\uD654\uAC00 \uC788\uB294\uC9C0 \uB3CC\uC544\uBCFC \uC218 \uC788\uC5B4\uC694. \uD3B8\uC548\uD55C \uBC29\uC2DD\uC73C\uB85C \uB9C8\uC74C\uC744 \uC804\uD574 \uBCF4\uC138\uC694.`], [`\u2018${word}\u2019\uC774 \uC0AC\uB77C\uC9C0\uAC70\uB098 \uBCC0\uD55C \uAFC8`, `\uBCC0\uD654\uC5D0 \uB300\uD55C \uAE30\uB300\uB098 \uC544\uC26C\uC6C0\uC774 \uAFC8\uC5D0 \uB2F4\uACBC\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC9C0\uAE08 \uC9C0\uD0A4\uACE0 \uC2F6\uC740 \uAC83\uACFC \uBC14\uAFB8\uACE0 \uC2F6\uC740 \uAC83\uC744 \uB098\uB220 \uBCF4\uC138\uC694.`]], related: ["\uB9C8\uC74C", "\uBCC0\uD654", "\uC0AC\uB78C", "\uC7A5\uC18C", "\uAC10\uC815"], action: "\uAFC8\uC5D0\uC11C \uAC00\uC7A5 \uAC15\uD558\uAC8C \uB290\uB080 \uAC10\uC815\uC744 \uD55C \uB2E8\uC5B4\uB85C \uC801\uACE0, \uADF8 \uAC10\uC815\uC774 \uC694\uC998 \uC5B4\uB5A4 \uC77C\uACFC \uB2FF\uC544 \uC788\uB294\uC9C0 \uC0B4\uD3B4\uBCF4\uC138\uC694." };
  }
  function interpretDream(word, profile = null) {
    const normalized = String(word || "").trim().slice(0, 40) || "\uAE30\uC5B5\uB098\uB294 \uC7A5\uBA74";
    const dream = findDream(normalized);
    let chart = null;
    if (profile?.birthISO && /^\d{4}-\d{2}-\d{2}$/.test(profile.birthISO)) try {
      const timeKnown = Boolean(profile.time && profile.time !== "\uC2DC\uAC04 \uBAA8\uB984");
      chart = calculateSaju({ birthISO: profile.birthISO, time: timeKnown ? profile.time : "00:00", timeKnown, calendar: profile.calendar || "\uC591\uB825", gender: profile.gender, birthPlace: profile.birthPlace || "seoul" });
    } catch {
    }
    const element = chart ? ELEMENTS3.reduce((best, item) => chart.elements[item] > chart.elements[best] ? item : best, "\uBAA9") : null;
    const hash7 = stableHash(`${normalized}|${chart?.dayMaster.hanja || "guest"}|${element || "\uAE30\uBCF8"}`);
    const caution = /탁|흙탕|무섭|불|다치|잃|헤매|시든/.test(normalized);
    const fortune = caution ? "\uC8FC\uC758" : dream.fortune;
    const score = fortune === "\uAE38\uBABD" ? 76 + hash7 % 20 : fortune === "\uC8FC\uC758" ? 35 + hash7 % 20 : 55 + hash7 % 21;
    const categories = [
      { title: "\uC7AC\uBB3C\xB7\uAE30\uD68C", score: Math.max(0, Math.min(100, score + (fortune === "\uAE38\uBABD" ? 2 : -2))), text: fortune === "\uAE38\uBABD" ? "\uC791\uC740 \uC81C\uC548\uACFC \uC8FC\uBCC0 \uC815\uBCF4\uB97C \uCC28\uBD84\uD788 \uC0B4\uD3B4\uBCF4\uC138\uC694. \uAE30\uD68C\uAC00 \uBCF4\uC5EC\uB3C4 \uC870\uAC74\uC744 \uD655\uC778\uD558\uBA74 \uC2E4\uC18D\uC744 \uCC59\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4." : "\uAE30\uB300\uC5D0 \uC55E\uC11C \uC9C0\uCD9C\uACFC \uC57D\uC18D\uC758 \uC870\uAC74\uC744 \uD655\uC778\uD574 \uBCF4\uC138\uC694. \uC775\uC219\uD55C \uC120\uD0DD\uC744 \uC810\uAC80\uD558\uB294 \uC77C\uC774 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4." },
      { title: "\uC77C\xB7\uD559\uC5C5", score: Math.max(0, Math.min(100, score + (element === "\uAE08" ? 2 : 0))), text: "\uD55C \uBC88\uC5D0 \uB9CE\uC740 \uC77C\uC744 \uBC8C\uC774\uAE30\uBCF4\uB2E4 \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uD558\uBA74 \uC9D1\uC911\uC744 \uC720\uC9C0\uD558\uAE30 \uC88B\uC2B5\uB2C8\uB2E4. \uBBF8\uB904 \uB454 \uC77C \uD558\uB098\uB97C \uB9C8\uBB34\uB9AC\uD574 \uBCF4\uC138\uC694." },
      { title: "\uC2EC\uB9AC\xB7\uAC74\uAC15", score: Math.max(0, Math.min(100, score + (fortune === "\uC8FC\uC758" ? -2 : 1))), text: "\uAFC8\uC5D0 \uB0A8\uC740 \uAC10\uC815\uC744 \uBB34\uB9AC\uD558\uAC8C \uD574\uC11D\uD558\uAE30\uBCF4\uB2E4 \uD734\uC2DD\uACFC \uC218\uBA74 \uC0C1\uD0DC\uB97C \uD568\uAED8 \uC0B4\uD3B4\uBCF4\uC138\uC694. \uAC00\uBCBC\uC6B4 \uC0B0\uCC45\uC774\uB098 \uD638\uD761 \uC815\uB9AC\uAC00 \uAE30\uBD84 \uC804\uD658\uC5D0 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4." },
      { title: "\uB300\uC778\xB7\uC5F0\uC560", score: Math.max(0, Math.min(100, score + (dream.key === "\uAF43" ? 3 : 0))), text: "\uC0C1\uB300\uC758 \uB9C8\uC74C\uC744 \uCD94\uCE21\uD558\uAE30\uBCF4\uB2E4 \uD3B8\uC548\uD55C \uC9C8\uBB38\uC73C\uB85C \uD655\uC778\uD574 \uBCF4\uC138\uC694. \uC791\uC740 \uAD00\uC2EC \uD45C\uD604\uC774 \uAD00\uACC4\uB97C \uBD80\uB4DC\uB7FD\uAC8C \uC774\uC5B4 \uC90D\uB2C8\uB2E4." }
    ];
    const elementText = chart ? `\uC785\uB825\uD55C \uBA85\uC2DD\uC5D0\uC11C\uB294 ${element} \uAE30\uC6B4\uC774 \uC0C1\uB300\uC801\uC73C\uB85C \uB450\uB4DC\uB7EC\uC9C0\uACE0, \uC77C\uAC04\uC740 ${chart.dayMaster.hanja}(${chart.dayMaster.hangul})\uC785\uB2C8\uB2E4. \uAFC8\uC758 \uC0C1\uC9D5\uC744 \uC774 \uAE30\uC6B4\uACFC \uC5F0\uACB0\uD574 \uC0DD\uD65C\uC758 \uC18D\uB3C4\uC640 \uAC10\uC815 \uC0C1\uD0DC\uB97C \uB3CC\uC544\uBCF4\uB294 \uCC38\uACE0\uB85C \uD65C\uC6A9\uD574 \uBCF4\uC138\uC694.` : "\uB4F1\uB85D\uB41C \uC0AC\uC8FC \uC815\uBCF4\uAC00 \uC5C6\uC5B4 \uC77C\uBC18\uC801\uC778 \uC0C1\uC9D5 \uD480\uC774\uB85C \uC548\uB0B4\uD569\uB2C8\uB2E4. \uAFC8\uC18D \uAC10\uC815\uACFC \uCD5C\uADFC \uC0DD\uD65C\uC758 \uD750\uB984\uC744 \uD568\uAED8 \uB5A0\uC62C\uB824 \uC790\uC2E0\uC5D0\uAC8C \uB9DE\uB294 \uC758\uBBF8\uB97C \uCC3E\uC544\uBCF4\uC138\uC694.";
    return { word: normalized, fortune, score, keywords: dream.keywords.slice(0, 5), summary: dream.summary, categories, scenarios: dream.scenarios, elementText, action: dream.action, related: dream.related, hasChart: Boolean(chart) };
  }

  // src/tojeong.js
  var import_manseryeok2 = __toESM(require_dist(), 1);
  var ELEMENTS4 = ["\uBAA9", "\uD654", "\uD1A0", "\uAE08", "\uC218"];
  var KEYWORDS2 = { \uBAA9: ["\uC548\uC815\uC131\uC7A5", "\uAE30\uD68C\uD3EC\uCC29", "\uC18D\uB3C4\uC870\uC808"], \uD654: ["\uD65C\uB825\uD68C\uBCF5", "\uAD00\uACC4\uD655\uC7A5", "\uC18D\uB3C4\uC870\uC808"], \uD1A0: ["\uAE30\uBC18\uB2E4\uC9C0\uAE30", "\uC2E4\uC18D\uAD00\uB9AC", "\uC548\uC815\uC131\uC7A5"], \uAE08: ["\uAE30\uC900\uC815\uB9AC", "\uAE30\uD68C\uD3EC\uCC29", "\uAF3C\uAF3C\uD55C\uD655\uC778"], \uC218: ["\uC720\uC5F0\uD55C\uD750\uB984", "\uB9C8\uC74C\uC815\uB9AC", "\uC18D\uB3C4\uC870\uC808"] };
  var MONTH_THEMES = [["\uACC4\uD68D", "\uC791\uC740 \uBAA9\uD45C\uBD80\uD130 \uC138\uC6CC \uBCF4\uC138\uC694."], ["\uAD00\uACC4", "\uBA3C\uC800 \uC548\uBD80\uB97C \uAC74\uB124\uBA74 \uD611\uB825\uC774 \uC26C\uC6CC\uC9D1\uB2C8\uB2E4."], ["\uC9D1\uC911", "\uC911\uC694\uD55C \uC77C\uC740 \uC21C\uC11C\uB97C \uC815\uD574 \uCC98\uB9AC\uD574 \uBCF4\uC138\uC694."], ["\uC815\uB9AC", "\uBBF8\uB904 \uB454 \uC77C\uC744 \uD558\uB098\uC529 \uB9C8\uBB34\uB9AC\uD558\uAE30 \uC88B\uC2B5\uB2C8\uB2E4."], ["\uAE30\uD68C", "\uC0C8 \uC81C\uC548\uC740 \uC870\uAC74\uC744 \uD655\uC778\uD55C \uB4A4 \uC6C0\uC9C1\uC774\uC138\uC694."], ["\uADE0\uD615", "\uC77C\uC815\uC5D0 \uC5EC\uC720\uB97C \uB450\uACE0 \uCCB4\uB825\uC744 \uC0B4\uD3B4\uBCF4\uC138\uC694."], ["\uD611\uB825", "\uC5ED\uD560\uACFC \uAE30\uB300\uB97C \uBBF8\uB9AC \uB098\uB204\uBA74 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4."], ["\uC810\uAC80", "\uACC4\uC57D\uACFC \uC9C0\uCD9C \uB0B4\uC5ED\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uBCF4\uC138\uC694."], ["\uC804\uD658", "\uC775\uC219\uD55C \uBC29\uC2DD\uC5D0 \uC791\uC740 \uBCC0\uD654\uB97C \uC2DC\uB3C4\uD574 \uBCF4\uC138\uC694."], ["\uC218\uD655", "\uC313\uC544 \uC628 \uB178\uB825\uC774 \uACB0\uACFC\uB85C \uC774\uC5B4\uC9C0\uB294\uC9C0 \uC810\uAC80\uD558\uC138\uC694."], ["\uD734\uC2DD", "\uC18D\uB3C4\uB97C \uB0AE\uCD94\uACE0 \uD68C\uBCF5 \uC2DC\uAC04\uC744 \uB9C8\uB828\uD574 \uBCF4\uC138\uC694."], ["\uB9C8\uBB34\uB9AC", "\uC62C\uD574\uC758 \uC131\uACFC\uB97C \uB3CC\uC544\uBCF4\uACE0 \uB2E4\uC74C \uACC4\uD68D\uC744 \uC138\uC6CC \uBCF4\uC138\uC694."]];
  function hash2(text) {
    let h = 2166136261;
    for (const ch of text) {
      h ^= ch.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function clamp2(value, min = 0, max = 100) {
    return Math.max(min, Math.min(max, value));
  }
  var STEM_NUMBER = { \u7532: 9, \u5DF1: 9, \u4E59: 8, \u5E9A: 8, \u4E19: 7, \u8F9B: 7, \u4E01: 6, \u58EC: 6, \u620A: 5, \u7678: 5 };
  var BRANCH_NUMBER = { \u5B50: 11, \u4E11: 13, \u5BC5: 10, \u536F: 10, \u8FB0: 13, \u5DF3: 9, \u5348: 9, \u672A: 13, \u7533: 12, \u9149: 12, \u620C: 13, \u4EA5: 11 };
  var MONTH_BRANCH_NUMBER = { \u5B50: 9, \u4E11: 8, \u5BC5: 7, \u536F: 6, \u8FB0: 5, \u5DF3: 4, \u5348: 9, \u672A: 8, \u7533: 7, \u9149: 6, \u620C: 5, \u4EA5: 4 };
  var DAY_BRANCH_NUMBER = { \u5B50: 9, \u4E11: 11, \u5BC5: 8, \u536F: 8, \u8FB0: 11, \u5DF3: 7, \u5348: 7, \u672A: 11, \u7533: 10, \u9149: 10, \u620C: 11, \u4EA5: 9 };
  var UPPER_TRIGRAM = { 1: ["\uAC74\uAD18", "\u4E7E", "Qian"], 2: ["\uD0DC\uAD18", "\u514C", "Dui"], 3: ["\uB9AC\uAD18", "\u96E2", "Li"], 4: ["\uC9C4\uAD18", "\u9707", "Zhen"], 5: ["\uC190\uAD18", "\u5DFD", "Xun"], 6: ["\uAC10\uAD18", "\u574E", "Kan"], 7: ["\uAC04\uAD18", "\u826E", "Gen"], 8: ["\uACE4\uAD18", "\u5764", "Kun"] };
  var remainder = (value, divisor) => value % divisor || divisor;
  function traditionalGua(profile, year) {
    if (!profile?.birthISO || !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(profile.birthISO)) return null;
    const [birthYear, birthMonth, birthDay] = profile.birthISO.split("-").map(Number);
    let lunarBirth;
    try {
      lunarBirth = profile.calendar === "\uC591\uB825" ? (0, import_manseryeok2.solarToLunar)(birthYear, birthMonth, birthDay) : { year: birthYear, month: birthMonth, day: birthDay, isLeapMonth: profile.calendar === "\uC74C\uB825 \uC724\uB2EC" };
    } catch {
      return null;
    }
    if (!lunarBirth || lunarBirth.month < 1 || lunarBirth.month > 12 || lunarBirth.day < 1 || lunarBirth.day > 30) return null;
    const first = (0, import_manseryeok2.lunarToSolar)(year, lunarBirth.month, 1, false), next = lunarBirth.month === 12 ? (0, import_manseryeok2.lunarToSolar)(year + 1, 1, 1, false) : (0, import_manseryeok2.lunarToSolar)(year, lunarBirth.month + 1, 1, false);
    if (!first || !next) return null;
    const lunarMonthDays = Math.round((Date.UTC(next.year, next.month - 1, next.day) - Date.UTC(first.year, first.month - 1, first.day)) / 864e5);
    const targetSolar = (0, import_manseryeok2.lunarToSolar)(year, lunarBirth.month, Math.min(lunarBirth.day, lunarMonthDays), false);
    if (!targetSolar) return null;
    const yearChart = calculateSaju({ birthISO: `${year}-08-01`, calendar: "\uC591\uB825", timeKnown: false, birthPlace: profile.birthPlace || "seoul" });
    const dayChart = calculateSaju({ birthISO: `${targetSolar.year}-${String(targetSolar.month).padStart(2, "0")}-${String(targetSolar.day).padStart(2, "0")}`, calendar: "\uC591\uB825", timeKnown: false, birthPlace: profile.birthPlace || "seoul" });
    const yearPillar = yearChart.pillars.year, monthBranches = ["\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5", "\u5B50", "\u4E11"], monthStemStarts = { \u7532: "\u4E19", \u5DF1: "\u4E19", \u4E59: "\u620A", \u5E9A: "\u620A", \u4E19: "\u5E9A", \u8F9B: "\u5E9A", \u4E01: "\u58EC", \u58EC: "\u58EC", \u620A: "\u7532", \u7678: "\u7532" }, stems = ["\u7532", "\u4E59", "\u4E19", "\u4E01", "\u620A", "\u5DF1", "\u5E9A", "\u8F9B", "\u58EC", "\u7678"], monthBranch = monthBranches[lunarBirth.month - 1], monthStem = stems[(stems.indexOf(monthStemStarts[yearPillar[0]]) + lunarBirth.month - 1) % 10], monthPillar = `${monthStem}${monthBranch}`, dayPillar = dayChart.pillars.day;
    const age = year - lunarBirth.year + 1;
    const upper = remainder(age + STEM_NUMBER[yearPillar[0]] + BRANCH_NUMBER[yearPillar[1]], 8);
    const middle = remainder(lunarMonthDays + STEM_NUMBER[monthPillar[0]] + MONTH_BRANCH_NUMBER[monthPillar[1]], 6);
    const lower = remainder(lunarBirth.day + STEM_NUMBER[dayPillar[0]] + DAY_BRANCH_NUMBER[dayPillar[1]], 3);
    const number = upper * 100 + middle * 10 + lower;
    const traditionalName = number === 331 ? "\uC591\uC801\uB300\uACE0 \uC218\uB871\uCC9C\uAE08(\u967D\u7FDF\u5927\u8CC8 \u624B\u5F04\u5343\u91D1)" : `${UPPER_TRIGRAM[upper][0]} \xB7 \uC911\uAD18 ${middle} \xB7 \uD558\uAD18 ${lower}`;
    const traditionalNameEn = number === 331 ? "Great Merchant of Yangzhai, Handling a Thousand in Gold (\u967D\u7FDF\u5927\u8CC8 \u624B\u5F04\u5343\u91D1)" : `${UPPER_TRIGRAM[upper][2]} trigram \xB7 middle ${middle} \xB7 lower ${lower}`;
    return { number, upper, middle, lower, yearPillar, monthPillar, dayPillar, lunarBirth, lunarMonthDays, age, upperName: UPPER_TRIGRAM[upper], traditionalName, traditionalNameEn };
  }
  function buildTojeong(profile = null, year = 2027) {
    let chart = null;
    if (profile?.birthISO && /^\d{4}-\d{2}-\d{2}$/.test(profile.birthISO)) try {
      const timeKnown = Boolean(profile.time && profile.time !== "\uC2DC\uAC04 \uBAA8\uB984");
      chart = calculateSaju({ birthISO: profile.birthISO, time: timeKnown ? profile.time : "00:00", timeKnown, calendar: profile.calendar || "\uC591\uB825", gender: profile.gender, birthPlace: profile.birthPlace || "seoul" });
    } catch {
    }
    const element = chart ? ELEMENTS4.reduce((best, item) => chart.elements[item] > chart.elements[best] ? item : best, "\uBAA9") : "\uD1A0";
    const identity = chart ? `${profile.birthISO}|${chart.pillars.year}|${chart.pillars.month}|${chart.pillars.day}|${chart.pillars.hour || ""}|${chart.dayMaster.hanja}` : `guest|${year}`;
    const yearPillar = year === 2027 ? "\u4E01\u672A" : "\uC5F0\uC6B4";
    const seed = hash2(`${identity}|${year}|${yearPillar}`);
    const score = 60 + seed % 31;
    const guaParts = traditionalGua(profile, year);
    const gua = guaParts?.number ?? null;
    const keywords = KEYWORDS2[element];
    const overall = score >= 82 ? "\uCC28\uBD84\uD55C \uC900\uBE44\uAC00 \uAE30\uD68C\uB97C \uC548\uC815\uC801\uC73C\uB85C \uD0A4\uC6B0\uB294 \uD55C \uD574\uC608\uC694." : score >= 70 ? "\uC775\uC219\uD55C \uAE30\uBC18\uC744 \uB2E4\uC9C0\uBA70 \uC791\uC740 \uBCC0\uD654\uB97C \uC2DC\uB3C4\uD558\uAE30 \uC88B\uC740 \uD750\uB984\uC774\uC5D0\uC694." : "\uD070 \uACB0\uC815\uBCF4\uB2E4 \uC0DD\uD65C\uC758 \uADE0\uD615\uACFC \uAFB8\uC900\uD55C \uC810\uAC80\uC774 \uB3C4\uC6C0\uC774 \uB418\uB294 \uD55C \uD574\uC608\uC694.";
    const summary = chart ? `${year}\uB144 \u4E01\u672A\uC758 \uC628\uD654\uD55C \uAE30\uC6B4\uACFC ${element} \uAE30\uC6B4\uC758 \uD2B9\uC131\uC744 \uD568\uAED8 \uC0B4\uD3B4\uBD05\uB2C8\uB2E4. \uC77C\uAC04 ${chart.dayMaster.hanja}(${chart.dayMaster.hangul})\uC744 \uC911\uC2EC\uC73C\uB85C \uBCF4\uBA74, \uC62C\uD574\uB294 \uC548\uC815\uB41C \uAE30\uBC18\uC744 \uB2E4\uC9C0\uACE0 \uC8FC\uBCC0\uACFC \uC870\uD654\uB97C \uC774\uB8E8\uBA70 \uAFB8\uC900\uD788 \uACB0\uC2E4\uC744 \uC313\uB294 \uD750\uB984\uC774\uC5D0\uC694. \uC911\uC694\uD55C \uC120\uD0DD\uC740 \uCDA9\uBD84\uD788 \uC0B4\uD53C\uACE0, \uC5EC\uC720 \uC788\uB294 \uC18D\uB3C4\uB85C \uC2E4\uC18D\uC744 \uB2E4\uC838 \uBCF4\uC138\uC694. \uC6B4\uC758 \uD750\uB984\uC740 \uC0DD\uD65C \uC18D \uD310\uB2E8\uC744 \uB3D5\uB294 \uCC38\uACE0\uB85C \uD65C\uC6A9\uD558\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4.` : `${year}\uB144 \u4E01\u672A\uC758 \uC628\uD654\uD558\uACE0 \uC870\uD654\uB85C\uC6B4 \uC0C1\uC9D5\uC744 \uBC14\uD0D5\uC73C\uB85C \uC62C\uD574\uC758 \uD070 \uD750\uB984\uC744 \uC0B4\uD3B4\uBD05\uB2C8\uB2E4. \uC548\uC815\uC801\uC778 \uC77C\uC0C1\uC744 \uC9C0\uD0A4\uBA70 \uC8FC\uBCC0\uACFC \uD611\uB825\uD558\uACE0, \uC791\uC740 \uACB0\uC2E4\uC744 \uAFB8\uC900\uD788 \uC313\uB294 \uD0DC\uB3C4\uAC00 \uB3C4\uC6C0\uC774 \uB3FC\uC694. \uC911\uC694\uD55C \uC120\uD0DD\uC740 \uC870\uAC74\uC744 \uCDA9\uBD84\uD788 \uD655\uC778\uD558\uACE0 \uC5EC\uC720 \uC788\uAC8C \uC9C4\uD589\uD574 \uBCF4\uC138\uC694. \uAC1C\uC778\uC758 \uC0DD\uB144 \uC815\uBCF4\uAC00 \uC5C6\uC5B4 \uC77C\uBC18\uC801\uC778 \uC5F0\uC6B4 \uD480\uC774\uB85C \uC548\uB0B4\uD569\uB2C8\uB2E4.`;
    const categories = [
      { title: "\uC7AC\uBB3C\xB7\uAE08\uC804", score: clamp2(score + (element === "\uD1A0" ? 3 : element === "\uAE08" ? 2 : -2)), text: "\uC218\uC785\uACFC \uC9C0\uCD9C\uC758 \uD750\uB984\uC744 \uAFB8\uC900\uD788 \uAE30\uB85D\uD558\uBA74 \uC2E4\uC18D\uC744 \uC9C0\uD0A4\uAE30 \uC88B\uC2B5\uB2C8\uB2E4. \uC0C8\uB85C\uC6B4 \uC81C\uC548\uC740 \uC870\uAC74\uACFC \uC704\uD5D8\uC744 \uCDA9\uBD84\uD788 \uD655\uC778\uD55C \uB4A4 \uACB0\uC815\uD574 \uBCF4\uC138\uC694." },
      { title: "\uC9C1\uC5C5\xB7\uC0AC\uC5C5", score: clamp2(score + (element === "\uBAA9" ? 3 : element === "\uD654" ? 2 : 0)), text: "\uAE30\uC874\uC5D0 \uC313\uC740 \uACBD\uD5D8\uC744 \uBC14\uD0D5\uC73C\uB85C \uB9E1\uC740 \uC77C\uC744 \uD655\uC7A5\uD560 \uC5EC\uC9C0\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uACC4\uD68D\uC744 \uC791\uC740 \uB2E8\uACC4\uB85C \uB098\uB204\uACE0 \uD611\uC5C5 \uBC94\uC704\uB97C \uBD84\uBA85\uD788 \uD558\uBA74 \uC548\uC815\uAC10\uC774 \uCEE4\uC9D1\uB2C8\uB2E4." },
      { title: "\uB300\uC778\xB7\uAC00\uC815", score: clamp2(score + (element === "\uD654" ? 3 : element === "\uC218" ? 1 : -1)), text: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uACFC \uAE30\uB300\uB97C \uAD6C\uCCB4\uC801\uC73C\uB85C \uB098\uB204\uBA74 \uC624\uD574\uB97C \uC904\uC77C \uC218 \uC788\uC5B4\uC694. \uBC14\uC05C \uC2DC\uAE30\uC5D0\uB3C4 \uC9E7\uC740 \uC548\uBD80\uC640 \uC57D\uC18D\uC744 \uCC59\uACA8 \uBCF4\uC138\uC694." },
      { title: "\uAC74\uAC15\xB7\uCEE8\uB514\uC158", score: clamp2(score + (element === "\uC218" ? 2 : element === "\uD654" ? -2 : 0)), text: "\uC77C\uC815\uC774 \uBAB0\uB9B4 \uB54C\uB294 \uD734\uC2DD\uACFC \uC218\uBA74\uC744 \uBA3C\uC800 \uD655\uBCF4\uD574 \uBCF4\uC138\uC694. \uBB34\uB9AC\uD55C \uBAA9\uD45C\uBCF4\uB2E4 \uAFB8\uC900\uD788 \uC774\uC5B4\uAC08 \uC218 \uC788\uB294 \uC0DD\uD65C \uB9AC\uB4EC\uC774 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4." }
    ];
    const monthly = MONTH_THEMES.map(([keyword, advice2], index) => {
      const variation = (seed >>> index % 4 * 8) % 13;
      const monthScore = clamp2(54 + (score + index * 7 + variation) % 39);
      return { month: index + 1, score: monthScore, keyword, advice: advice2 };
    });
    const guides = [`\uC77C\uAC04 ${chart?.dayMaster.hanja || "\uC77C\uAC04"}\uACFC ${element} \uAE30\uC6B4\uC744 \uCC38\uACE0\uD574, \uD070 \uBAA9\uD45C\uB97C \uC6D4\uBCC4 \uC2E4\uD589 \uACC4\uD68D\uC73C\uB85C \uB098\uB204\uC5B4 \uBCF4\uC138\uC694.`, `\uAE30\uD68C\uAC00 \uC654\uC744 \uB54C\uB294 \uC8FC\uBCC0\uACFC \uC0C1\uC758\uD558\uACE0 \uD655\uC778 \uAC00\uB2A5\uD55C \uC870\uAC74\uBD80\uD130 \uC815\uB9AC\uD558\uBA74 \uC548\uC815\uC801\uC73C\uB85C \uC120\uD0DD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.`];
    const cautions = ["\uAE09\uD55C \uACB0\uC815\uC774\uB098 \uAC10\uC815\uC801\uC778 \uC9C0\uCD9C\uC740 \uD558\uB8E8 \uC815\uB3C4 \uC2DC\uAC04\uC744 \uB450\uACE0 \uB2E4\uC2DC \uC0B4\uD3B4\uBCF4\uC138\uC694.", "\uBC14\uC05C \uC2DC\uAE30\uC5D0\uB294 \uBD80\uD0C1\uC744 \uD63C\uC790 \uB5A0\uC548\uC9C0 \uB9D0\uACE0 \uC77C\uC815\uACFC \uC5ED\uD560\uC744 \uBBF8\uB9AC \uC870\uC815\uD574 \uBCF4\uC138\uC694."];
    return { year, yearPillar, score, overall, gua, guaParts, keywords, summary, categories, monthly, guides, cautions, element, dayMaster: chart?.dayMaster || null, pillars: chart?.pillars || null, timeLabel: chart ? correctedBirthTimeLabel(chart, profile) : "\uC2DC\uAC04 \uC815\uBCF4 \uC5C6\uC74C", timePeriodId: chart?.timeCorrection?.periodId || null, hasChart: Boolean(chart) };
  }

  // src/career-recommendation.js
  var FAMILY_BY_TEN_GOD = { \uC2DD\uC2E0: "maker", \uC0C1\uAD00: "maker", \uD3B8\uC7AC: "operator", \uC815\uC7AC: "operator", \uD3B8\uAD00: "manager", \uC815\uAD00: "manager", \uD3B8\uC778: "analyst", \uC815\uC778: "analyst", \uBE44\uACAC: "solo", \uAC81\uC7AC: "solo" };
  function getCareerRecommendation(chart) {
    const tenGod = getTopTenGods(chart?.tenGods)[0] || chart?.gyeokguk?.tenGod || "\uBE44\uACAC";
    return { tenGod, family: FAMILY_BY_TEN_GOD[tenGod] || "analyst" };
  }

  // src/new-year.js
  var ELEMENTS5 = ["\uBAA9", "\uD654", "\uD1A0", "\uAE08", "\uC218"];
  var ELEMENT_THEME = {
    \uBAA9: { keywords: ["\uC0C8\uB85C\uC6B4\uADE0\uD615", "\uAE30\uD68C\uD3EC\uCC29", "\uAFB8\uC900\uD55C\uC131\uC7A5"], color: "\uCD08\uB85D\uC0C9 \uACC4\uC5F4", direction: "\uB3D9\uCABD", season: "\uBD04", habit: "\uB9E4\uC8FC \uD560 \uC77C\uC744 \uC138 \uAC00\uC9C0\uB85C \uC815\uB9AC\uD558\uAE30", asset: "\uACC4\uD68D\uD55C \uC608\uC0B0\uACFC \uC800\uCD95 \uBAA9\uD45C\uB97C \uC815\uD574 \uAFB8\uC900\uD788 \uD655\uC778\uD574 \uBCF4\uC138\uC694.", career: "\uBC30\uC6C0\uACFC \uC791\uC740 \uC2DC\uB3C4\uAC00 \uB2E4\uC74C \uAE30\uD68C\uB85C \uC774\uC5B4\uC9C8 \uC218 \uC788\uC5B4\uC694. \uC77C\uC744 \uB2E8\uACC4\uBCC4\uB85C \uB098\uB220 \uC9C4\uD589\uD558\uBA74 \uD750\uB984\uC744 \uC0B4\uB9AC\uAE30 \uC88B\uC2B5\uB2C8\uB2E4.", relationship: "\uC0C8\uB85C\uC6B4 \uB9CC\uB0A8\uACFC \uD611\uC5C5\uC758 \uD3ED\uC774 \uB113\uC5B4\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBA3C\uC800 \uAD00\uC2EC\uC744 \uD45C\uD604\uD558\uB418 \uC0C1\uB300\uC758 \uC18D\uB3C4\uB3C4 \uC0B4\uD3B4\uBCF4\uC138\uC694.", health: "\uD65C\uB3D9\uB7C9\uC744 \uC870\uAE08\uC529 \uB298\uB9AC\uACE0 \uCDA9\uBD84\uD55C \uC218\uBA74\uC744 \uD568\uAED8 \uCC59\uACA8 \uBCF4\uC138\uC694." },
    \uD654: { keywords: ["\uAD00\uACC4\uC758\uC628\uB3C4", "\uD65C\uB825\uD68C\uBCF5", "\uC18D\uB3C4\uC870\uC808"], color: "\uB530\uB73B\uD55C \uC8FC\uD669\uC0C9 \uACC4\uC5F4", direction: "\uB0A8\uCABD", season: "\uC5EC\uB984", habit: "\uD558\uB8E8 \uC911 \uC7A0\uAE50 \uD734\uB300\uC804\uD654\uB97C \uB0B4\uB824\uB450\uACE0 \uC26C\uAE30", asset: "\uAE30\uBD84\uC5D0 \uB530\uB978 \uC9C0\uCD9C\uC740 \uD55C \uBC88 \uB354 \uC0B4\uD3B4\uBCF4\uC138\uC694. \uC791\uC740 \uBAA9\uD45C\uB97C \uC815\uD558\uBA74 \uD65C\uAE30\uB97C \uC2E4\uC18D\uC73C\uB85C \uC5F0\uACB0\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.", career: "\uD45C\uD604\uB825\uACFC \uCD94\uC9C4\uB825\uC744 \uBC1C\uD718\uD558\uAE30 \uC88B\uC9C0\uB9CC, \uC9C4\uD589 \uC18D\uB3C4\uC640 \uB9C8\uAC10 \uC77C\uC815\uC744 \uD568\uAED8 \uAD00\uB9AC\uD558\uBA74 \uC548\uC815\uAC10\uC774 \uC0DD\uAE41\uB2C8\uB2E4.", relationship: "\uB530\uB73B\uD55C \uB300\uD654\uAC00 \uAD00\uACC4\uC5D0 \uD65C\uAE30\uB97C \uB354\uD560 \uC218 \uC788\uC5B4\uC694. \uAC10\uC815\uC774 \uC55E\uC124 \uB54C\uB294 \uC7A0\uC2DC \uC0DD\uAC01\uC744 \uC815\uB9AC\uD55C \uB4A4 \uB9D0\uD574 \uBCF4\uC138\uC694.", health: "\uC77C\uC815\uC774 \uBAB0\uB9AC\uC9C0 \uC54A\uB3C4\uB85D \uD734\uC2DD \uC2DC\uAC04\uC744 \uBBF8\uB9AC \uC815\uD574 \uB450\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4." },
    \uD1A0: { keywords: ["\uC2E4\uC18D\uC810\uAC80", "\uAE30\uBC18\uB2E4\uC9C0\uAE30", "\uC0C8\uB85C\uC6B4\uADE0\uD615"], color: "\uBCA0\uC774\uC9C0\xB7\uD669\uD1A0\uC0C9 \uACC4\uC5F4", direction: "\uC911\uC559 (\uB0A8\uC11C\uCABD)", season: "\uD658\uC808\uAE30", habit: "\uC8FC\uAC04 \uC9C0\uCD9C\uACFC \uC77C\uC815\uC744 \uD55C \uBC88\uC529 \uC810\uAC80\uD558\uAE30", asset: "\uAE30\uBC18\uC744 \uB2E4\uC9C0\uACE0 \uC7A5\uAE30 \uACC4\uD68D\uC744 \uC810\uAC80\uD558\uAE30\uC5D0 \uC54C\uB9DE\uC740 \uD750\uB984\uC785\uB2C8\uB2E4. \uD070 \uACB0\uC815\uBCF4\uB2E4 \uAC10\uB2F9\uD560 \uC218 \uC788\uB294 \uBC94\uC704\uBD80\uD130 \uD655\uC778\uD558\uC138\uC694.", career: "\uC313\uC544 \uC628 \uACBD\uD5D8\uACFC \uCC45\uC784\uAC10\uC774 \uAC15\uC810\uC774 \uB429\uB2C8\uB2E4. \uBCC0\uD654\uAC00 \uD544\uC694\uD560 \uB54C\uB294 \uC791\uC740 \uC2E4\uD5D8\uBD80\uD130 \uC2DC\uC791\uD574 \uBCF4\uC138\uC694.", relationship: "\uC2E0\uB8B0\uC640 \uC57D\uC18D\uC744 \uC9C0\uD0A4\uB294 \uD0DC\uB3C4\uAC00 \uAD00\uACC4\uB97C \uB2E8\uB2E8\uD558\uAC8C \uD569\uB2C8\uB2E4. \uBD80\uB2F4\uC774 \uC313\uC774\uC9C0 \uC54A\uB3C4\uB85D \uC11C\uB85C\uC758 \uC5ED\uD560\uC744 \uB098\uB220 \uBCF4\uC138\uC694.", health: "\uC2DD\uC0AC\uC640 \uC218\uBA74 \uC2DC\uAC04\uC744 \uC77C\uC815\uD558\uAC8C \uC720\uC9C0\uD558\uBA74 \uCEE8\uB514\uC158 \uAD00\uB9AC\uC5D0 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4." },
    \uAE08: { keywords: ["\uAE30\uC900\uC815\uB9AC", "\uC2E4\uC18D\uC810\uAC80", "\uAE30\uD68C\uD3EC\uCC29"], color: "\uD770\uC0C9\xB7\uD68C\uC0C9 \uACC4\uC5F4", direction: "\uC11C\uCABD", season: "\uAC00\uC744", habit: "\uD558\uB8E8 \uC5C5\uBB34\uB97C \uB9C8\uCE58\uBA70 \uB2E4\uC74C \uB0A0 \uC6B0\uC120\uC21C\uC704 \uC801\uAE30", asset: "\uAF3C\uAF3C\uD55C \uC810\uAC80\uC774 \uC7AC\uC815\uC758 \uC548\uC815\uAC10\uC744 \uB192\uC785\uB2C8\uB2E4. \uACC4\uC57D\uC774\uB098 \uD070 \uC9C0\uCD9C\uC740 \uC870\uAC74\uC744 \uCDA9\uBD84\uD788 \uBE44\uAD50\uD574 \uBCF4\uC138\uC694.", career: "\uAE30\uC900\uC744 \uC138\uC6B0\uACE0 \uC77C\uC744 \uC815\uB3C8\uD558\uB294 \uB2A5\uB825\uC774 \uB3CB\uBCF4\uC77C \uC218 \uC788\uC5B4\uC694. \uC644\uC131\uB3C4\uB97C \uB192\uC774\uB418 \uC801\uC808\uD55C \uB9C8\uAC10 \uC2DC\uC810\uC744 \uC815\uD574 \uBCF4\uC138\uC694.", relationship: "\uC194\uC9C1\uD558\uACE0 \uAD6C\uCCB4\uC801\uC778 \uB300\uD654\uAC00 \uC624\uD574\uB97C \uC904\uC785\uB2C8\uB2E4. \uAE30\uC900\uC744 \uB9D0\uD560 \uB54C \uC0C1\uB300\uC758 \uC785\uC7A5\uB3C4 \uD568\uAED8 \uD655\uC778\uD574 \uBCF4\uC138\uC694.", health: "\uAE34\uC7A5\uACFC \uD53C\uB85C\uAC00 \uC313\uC774\uC9C0 \uC54A\uB3C4\uB85D \uAC00\uBCBC\uC6B4 \uC2A4\uD2B8\uB808\uCE6D\uACFC \uD734\uC2DD\uC744 \uB354\uD574 \uBCF4\uC138\uC694." },
    \uC218: { keywords: ["\uC720\uC5F0\uD55C\uD750\uB984", "\uAD00\uACC4\uC758\uC628\uB3C4", "\uB9C8\uC74C\uC758\uC5EC\uC720"], color: "\uC9D9\uC740 \uB0A8\uC0C9 \uACC4\uC5F4", direction: "\uBD81\uCABD", season: "\uACA8\uC6B8", habit: "\uC77C\uC815 \uC0AC\uC774\uC5D0 \uC9E7\uC740 \uD734\uC2DD\uACFC \uBB3C \uB9C8\uC2DC\uB294 \uC2DC\uAC04 \uB450\uAE30", asset: "\uC815\uBCF4\uB97C \uBAA8\uC73C\uACE0 \uC120\uD0DD\uC9C0\uB97C \uBE44\uAD50\uD558\uB294 \uD798\uC774 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4. \uACE0\uBBFC\uC774 \uAE38\uC5B4\uC9C0\uBA74 \uACB0\uC815 \uAE30\uC900\uACFC \uB9C8\uAC10 \uC2DC\uC810\uC744 \uC815\uD574 \uBCF4\uC138\uC694.", career: "\uC720\uC5F0\uD55C \uD310\uB2E8\uACFC \uAD00\uCC30\uB825\uC774 \uC0C8\uB85C\uC6B4 \uD574\uBC95\uC744 \uCC3E\uB294 \uB370 \uD798\uC744 \uBCF4\uD0ED\uB2C8\uB2E4. \uC0DD\uAC01\uC744 \uAD6C\uCCB4\uC801\uC778 \uC77C\uC815\uACFC \uC2E4\uD589\uC73C\uB85C \uC5F0\uACB0\uD574 \uBCF4\uC138\uC694.", relationship: "\uC0C1\uB300\uC758 \uAC10\uC815\uC744 \uC138\uC2EC\uD558\uAC8C \uC0B4\uD53C\uB294 \uC810\uC774 \uC7A5\uC810\uC785\uB2C8\uB2E4. \uD544\uC694\uD55C \uB9C8\uC74C\uC744 \uC9C1\uC811 \uD45C\uD604\uD558\uBA74 \uAD00\uACC4\uAC00 \uB354 \uD3B8\uC548\uD574\uC9C8 \uC218 \uC788\uC5B4\uC694.", health: "\uC218\uBA74\uACFC \uD734\uC2DD\uC758 \uB9AC\uB4EC\uC744 \uC9C0\uD0A4\uACE0 \uBB34\uB9AC\uD55C \uC77C\uC815\uC740 \uC5EC\uC720 \uC788\uAC8C \uC870\uC815\uD574 \uBCF4\uC138\uC694." }
  };
  var QUARTERS = [["1\uBD84\uAE30", "\uBD04", "\uAE30\uBC18 \uB2E4\uC9C0\uAE30", "\uC62C\uD574\uC758 \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uD558\uACE0 \uC791\uC740 \uC900\uBE44\uBD80\uD130 \uC2DC\uC791\uD574 \uBCF4\uC138\uC694."], ["2\uBD84\uAE30", "\uC5EC\uB984", "\uAD00\uACC4\uC640 \uD655\uC7A5", "\uD611\uC5C5 \uAE30\uD68C\uB294 \uC5ED\uD560\uACFC \uAE30\uB300\uB97C \uB098\uB208 \uB4A4 \uCC28\uBD84\uD788 \uB113\uD600 \uBCF4\uC138\uC694."], ["3\uBD84\uAE30", "\uAC00\uC744", "\uACB0\uC2E4\uACFC \uC815\uB9AC", "\uC9C4\uD589\uD55C \uC77C\uC744 \uC810\uAC80\uD558\uACE0 \uC131\uACFC\uC640 \uBCF4\uC644\uC810\uC744 \uAE30\uB85D\uD574 \uBCF4\uC138\uC694."], ["4\uBD84\uAE30", "\uACA8\uC6B8", "\uD68C\uBCF5\uACFC \uC7AC\uC815\uBE44", "\uC18D\uB3C4\uB97C \uC870\uC808\uD558\uACE0 \uB2E4\uC74C \uD574\uC5D0 \uC774\uC5B4\uAC08 \uACC4\uD68D\uC744 \uACE8\uB77C \uBCF4\uC138\uC694."]];
  var QUARTER_SCORE_OFFSETS = [-4, -1, 1, 4];
  function hash3(text) {
    let h = 2166136261;
    for (const ch of text) {
      h ^= ch.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function clamp3(value) {
    return Math.max(45, Math.min(96, value));
  }
  function buildNewYear(profile = null, year = 2027) {
    let chart = null;
    if (profile?.birthISO && /^\d{4}-\d{2}-\d{2}$/.test(profile.birthISO)) try {
      const timeKnown = Boolean(profile.time && profile.time !== "\uC2DC\uAC04 \uBAA8\uB984");
      chart = calculateSaju({ birthISO: profile.birthISO, time: timeKnown ? profile.time : "00:00", timeKnown, calendar: profile.calendar || "\uC591\uB825", gender: profile.gender, birthPlace: profile.birthPlace || "seoul" });
    } catch {
    }
    const element = chart ? ELEMENTS5.reduce((best, item) => chart.elements[item] > chart.elements[best] ? item : best, "\uBAA9") : "\uD1A0";
    const theme = ELEMENT_THEME[element];
    const identity = chart ? `${profile.birthISO}|${chart.pillars.year}|${chart.pillars.month}|${chart.pillars.day}|${chart.pillars.hour || ""}|${chart.dayMaster.hanja}` : "guest";
    const yearPillar = year === 2027 ? "\u4E01\u672A" : year === 2026 ? "\u4E19\u5348" : "\uC5F0\uC6B4";
    const seed = hash3(`${identity}|${year}|${yearPillar}`);
    const score = 66 + seed % 26;
    const overall = score >= 84 ? "\uCC28\uADFC\uD788 \uC313\uC544 \uC628 \uB178\uB825\uC774 \uC0C8 \uAE30\uD68C\uB85C \uC774\uC5B4\uC9C8 \uC218 \uC788\uB294 \uD55C \uD574\uC608\uC694." : score >= 74 ? "\uC0DD\uD65C\uC758 \uADE0\uD615\uC744 \uC9C0\uD0A4\uBA70 \uC2E4\uC18D \uC788\uB294 \uBCC0\uD654\uB97C \uC2DC\uB3C4\uD558\uAE30 \uC88B\uC544\uC694." : "\uC18D\uB3C4\uB97C \uC870\uC808\uD558\uACE0 \uC911\uC694\uD55C \uAE30\uBC18\uC744 \uC0B4\uD53C\uBA74 \uC548\uC815\uAC10\uC774 \uCEE4\uC9C0\uB294 \uD55C \uD574\uC608\uC694.";
    const summary = chart ? `${year}\uB144 ${yearPillar}\uC758 \uC804\uD1B5 \uC0C1\uC9D5\uACFC ${element} \uAE30\uC6B4\uC744 \uD568\uAED8 \uCC38\uACE0\uD558\uBA74, \uC775\uC219\uD55C \uAE30\uBC18\uC744 \uC9C0\uD0A4\uBA74\uC11C \uD544\uC694\uD55C \uBCC0\uD654\uB97C \uB354\uD574 \uAC00\uB294 \uD750\uB984\uC73C\uB85C \uBCFC \uC218 \uC788\uC5B4\uC694. \uC77C\uAC04 ${chart.dayMaster.hanja}(${chart.dayMaster.hangul})\uC758 \uC131\uD5A5\uACFC \uC0AC\uC8FC \uBA85\uC2DD\uC758 \uC624\uD589 \uBD84\uD3EC\uB97C \uBC14\uD0D5\uC73C\uB85C \uD575\uC2EC \uD0A4\uC6CC\uB4DC\uB97C \uAD6C\uC131\uD588\uC2B5\uB2C8\uB2E4. \uD070 \uBAA9\uD45C\uB294 \uC2E4\uD589 \uAC00\uB2A5\uD55C \uB2E8\uACC4\uB85C \uB098\uB204\uACE0, \uAD00\uACC4\uC640 \uC77C\uC758 \uC18D\uB3C4\uB97C \uC801\uC808\uD788 \uC870\uC728\uD574 \uBCF4\uC138\uC694. \uD55C \uD574\uC758 \uD750\uB984\uC740 \uC0C8\uD574 \uACC4\uD68D\uC744 \uB3CC\uC544\uBCF4\uB294 \uCC38\uACE0\uB85C \uD65C\uC6A9\uD574 \uC8FC\uC138\uC694.` : `${year}\uB144 ${yearPillar}\uC758 \uC804\uD1B5 \uC0C1\uC9D5\uC744 \uBC14\uD0D5\uC73C\uB85C \uC548\uC815\uACFC \uBCC0\uD654\uC758 \uADE0\uD615\uC744 \uC0B4\uD3B4\uBD05\uB2C8\uB2E4. \uC775\uC219\uD55C \uC0DD\uD65C \uAE30\uBC18\uC744 \uC9C0\uD0A4\uBA74\uC11C \uC791\uAC8C \uC2DC\uB3C4\uD560 \uC218 \uC788\uB294 \uACC4\uD68D\uC744 \uACE8\uB77C \uBCF4\uC138\uC694. \uC911\uC694\uD55C \uC120\uD0DD\uC740 \uCDA9\uBD84\uD55C \uC815\uBCF4\uC640 \uD604\uC2E4\uC801\uC778 \uC5EC\uAC74\uC744 \uD568\uAED8 \uD655\uC778\uD558\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4. \uAC1C\uC778\uC758 \uC0DD\uB144 \uC815\uBCF4\uAC00 \uC5C6\uC5B4 \uC77C\uBC18\uC801\uC778 \uC2E0\uB144 \uD750\uB984\uC73C\uB85C \uC548\uB0B4\uD569\uB2C8\uB2E4.`;
    const offsets = [2, 0, -2, 1];
    const categories = [
      { title: "\uC7AC\uBB3C\xB7\uC790\uC0B0", score: clamp3(score + offsets[(seed >>> 2) % 4]), text: theme.asset },
      { title: "\uCEE4\uB9AC\uC5B4\xB7\uC77C", score: clamp3(score + offsets[(seed >>> 5) % 4]), text: theme.career },
      { title: "\uC778\uAC04\uAD00\uACC4\xB7\uC5F0\uC560", score: clamp3(score + offsets[(seed >>> 8) % 4]), text: theme.relationship },
      { title: "\uAC74\uAC15\xB7\uCEE8\uB514\uC158", score: clamp3(score + offsets[(seed >>> 11) % 4]), text: theme.health }
    ];
    const rotation = seed % QUARTER_SCORE_OFFSETS.length;
    const quarters = QUARTERS.map(([quarter, season, keyword, advice2], index) => ({ quarter, season, keyword, advice: advice2, score: clamp3(score + QUARTER_SCORE_OFFSETS[(index + rotation) % QUARTER_SCORE_OFFSETS.length]) }));
    const points = [{ title: "\uD589\uC6B4\uC758 \uC0C9\uC0C1", value: theme.color }, { title: "\uD589\uC6B4\uC758 \uBC29\uD5A5", value: theme.direction }, { title: "\uD589\uC6B4\uC758 \uACC4\uC808", value: theme.season }, { title: "\uCD94\uCC9C \uC2B5\uAD00", value: theme.habit }];
    const resolution = chart ? `${chart.dayMaster.hanja} \uC77C\uAC04\uACFC ${element} \uC624\uD589\uC758 \uAC15\uC810\uC744 \uC0B4\uB824, \uC62C\uD574\uB294 \uAFB8\uC900\uD788 \uC774\uC5B4\uAC08 \uC218 \uC788\uB294 \uBAA9\uD45C \uD558\uB098\uB97C \uC815\uD574 \uBCF4\uC138\uC694.` : "\uC62C\uD574\uB294 \uC2E4\uCC9C \uAC00\uB2A5\uD55C \uBAA9\uD45C \uD558\uB098\uB97C \uC815\uD558\uACE0, \uB9E4\uB2EC \uC791\uC740 \uC9C4\uC804\uC744 \uD655\uC778\uD574 \uBCF4\uC138\uC694.";
    const timeLabel = chart ? correctedBirthTimeLabel(chart, profile) : "\uC2DC\uAC04 \uC815\uBCF4 \uC5C6\uC74C";
    return { year, yearPillar, score, overall, summary, keywords: theme.keywords, categories, quarters, points, resolution, element, dayMaster: chart?.dayMaster || null, pillars: chart?.pillars || null, birthISO: chart ? profile.birthISO : null, timeLabel, timePeriodId: chart?.timeCorrection?.periodId || null, hasChart: Boolean(chart) };
  }

  // src/biorhythm.js
  var CYCLES = [{ key: "physical", label: "\uC2E0\uCCB4 \uB9AC\uB4EC", english: "Physical", period: 23, color: "#365b48" }, { key: "emotional", label: "\uAC10\uC131 \uB9AC\uB4EC", english: "Emotional", period: 28, color: "#ca7049" }, { key: "intellectual", label: "\uC9C0\uC131 \uB9AC\uB4EC", english: "Intellectual", period: 33, color: "#657b8b" }];
  var DAY_MS = 864e5;
  function localDate(now) {
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }
  function dayNumber(iso) {
    const [year, month, day] = iso.split("-").map(Number);
    return Math.floor(Date.UTC(year, month - 1, day) / DAY_MS);
  }
  function cycleValue(days, period) {
    return Math.sin(2 * Math.PI * days / period) * 100;
  }
  function phase(value) {
    if (Math.abs(value) < 12) return "\uC804\uD658\uAE30";
    if (value >= 78) return "\uACE0\uC810";
    return value > 0 ? "\uC0C1\uC2B9\uAE30" : "\uD734\uC2DD\uAE30";
  }
  function advice(key, value) {
    const messages = {
      physical: { high: "\uBAB8\uC758 \uD65C\uB825\uC774 \uC88B\uC740 \uD3B8\uC774\uC5D0\uC694. \uC0B0\uCC45\uC774\uB098 \uAC00\uBCBC\uC6B4 \uC6B4\uB3D9\uC744 \uD558\uB418 \uD604\uC7AC \uCEE8\uB514\uC158\uC5D0 \uB9DE\uCDB0 \uAC15\uB3C4\uB97C \uC870\uC808\uD574 \uBCF4\uC138\uC694.", rising: "\uBAB8\uC744 \uC6C0\uC9C1\uC774\uAE30 \uC88B\uC740 \uD750\uB984\uC774 \uC810\uCC28 \uC0B4\uC544\uB098\uC694. \uC9E7\uC740 \uC2A4\uD2B8\uB808\uCE6D\uC774\uB098 \uAC00\uBCBC\uC6B4 \uC678\uCD9C\uBD80\uD130 \uC2DC\uC791\uD574 \uBCF4\uC138\uC694.", transition: "\uBAB8\uC758 \uB9AC\uB4EC\uC774 \uBC14\uB00C\uB294 \uAD6C\uAC04\uC774\uC5D0\uC694. \uC6B4\uB3D9 \uAC15\uB3C4\uC640 \uC77C\uC815\uC744 \uD3C9\uC18C\uBCF4\uB2E4 \uC138\uC2EC\uD558\uAC8C \uC870\uC808\uD574 \uBCF4\uC138\uC694.", rest: "\uCCB4\uB825\uC774 \uD3C9\uC18C\uBCF4\uB2E4 \uCC9C\uCC9C\uD788 \uB530\uB77C\uC62C \uC218 \uC788\uC5B4\uC694. \uC26C\uB294 \uC2DC\uAC04\uC744 \uD655\uBCF4\uD558\uACE0 \uBB34\uB9AC\uD55C \uC77C\uC815\uC740 \uC904\uC5EC \uBCF4\uC138\uC694.", low: "\uC5D0\uB108\uC9C0\uB97C \uC544\uB07C\uB294 \uD3B8\uC774 \uC88B\uC740 \uB0A0\uC774\uC5D0\uC694. \uCDA9\uBD84\uD788 \uC26C\uACE0 \uBAB8\uC5D0 \uBD80\uB2F4\uC774 \uB418\uB294 \uD65C\uB3D9\uC740 \uBBF8\uB904\uB3C4 \uAD1C\uCC2E\uC2B5\uB2C8\uB2E4." },
      emotional: { high: "\uAC10\uC815 \uD45C\uD604\uACFC \uAD50\uB958\uAC00 \uD65C\uBC1C\uD574\uC9C0\uAE30 \uC26C\uC6CC\uC694. \uBC18\uAC00\uC6B4 \uC0AC\uB78C\uACFC \uB300\uD654\uB97C \uB098\uB204\uACE0 \uC911\uC694\uD55C \uC774\uC57C\uAE30\uB294 \uCC28\uBD84\uD788 \uC774\uC5B4\uAC00 \uBCF4\uC138\uC694.", rising: "\uB9C8\uC74C\uC774 \uC870\uAE08\uC529 \uAC00\uBCBC\uC6CC\uC9C0\uB294 \uD750\uB984\uC774\uC5D0\uC694. \uD3B8\uC548\uD55C \uB9CC\uB0A8\uC774\uB098 \uC88B\uC544\uD558\uB294 \uCDE8\uBBF8\uB85C \uAE30\uBD84\uC744 \uD658\uAE30\uD574 \uBCF4\uC138\uC694.", transition: "\uAC10\uC815\uC758 \uBCC0\uD654\uAC00 \uD3C9\uC18C\uBCF4\uB2E4 \uD06C\uAC8C \uB290\uAEF4\uC9C8 \uC218 \uC788\uC5B4\uC694. \uBC18\uC751\uD558\uAE30 \uC804\uC5D0 \uC7A0\uAE50 \uC0DD\uAC01\uC744 \uC815\uB9AC\uD558\uBA74 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4.", rest: "\uB9C8\uC74C\uC5D0 \uC5EC\uC720\uAC00 \uD544\uC694\uD55C \uB54C\uC608\uC694. \uD63C\uC790 \uC26C\uAC70\uB098 \uBBFF\uC744 \uB9CC\uD55C \uC0AC\uB78C\uACFC \uC18D\uB9C8\uC74C\uC744 \uB098\uB220 \uBCF4\uC138\uC694.", low: "\uAC10\uC815 \uC18C\uBAA8\uB97C \uC904\uC774\uACE0 \uD3B8\uC548\uD55C \uD658\uACBD\uC744 \uB9CC\uB4E4\uC5B4 \uBCF4\uC138\uC694. \uC911\uC694\uD55C \uAD00\uACC4 \uBB38\uC81C\uB294 \uCEE8\uB514\uC158\uC774 \uB098\uC544\uC9C4 \uB4A4 \uC774\uC57C\uAE30\uD574\uB3C4 \uC88B\uC2B5\uB2C8\uB2E4." },
      intellectual: { high: "\uC9D1\uC911\uACFC \uD310\uB2E8\uC774 \uC798 \uBC1C\uD718\uB420 \uC218 \uC788\uC5B4\uC694. \uACC4\uD68D \uC815\uB9AC\uB098 \uBD84\uC11D\uCC98\uB7FC \uC0DD\uAC01\uC774 \uD544\uC694\uD55C \uC77C\uC744 \uCC98\uB9AC\uD574 \uBCF4\uC138\uC694.", rising: "\uC0DD\uAC01\uC774 \uCC28\uCE30 \uB610\uB837\uD574\uC9C0\uB294 \uD750\uB984\uC774\uC5D0\uC694. \uBBF8\uB904 \uB454 \uACF5\uBD80\uB098 \uBB38\uC11C \uC791\uC5C5\uC744 \uC791\uC740 \uB2E8\uC704\uB85C \uC2DC\uC791\uD574 \uBCF4\uC138\uC694.", transition: "\uC9D1\uC911\uC774 \uD754\uB4E4\uB9B4 \uC218 \uC788\uB294 \uAD6C\uAC04\uC774\uC5D0\uC694. \uACB0\uB860\uC744 \uC11C\uB450\uB974\uAE30\uBCF4\uB2E4 \uB0B4\uC6A9\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uACE0 \uC9E7\uAC8C \uC26C\uC5B4 \uAC00\uC138\uC694.", rest: "\uBCF5\uC7A1\uD55C \uD310\uB2E8\uC740 \uBD80\uB2F4\uC774 \uB420 \uC218 \uC788\uC5B4\uC694. \uB2E8\uC21C\uD55C \uC77C\uBD80\uD130 \uC815\uB9AC\uD558\uACE0 \uC911\uC694\uD55C \uACB0\uC815\uC740 \uC2DC\uAC04\uC744 \uB450\uACE0 \uC0B4\uD3B4\uBCF4\uC138\uC694.", low: "\uC815\uBCF4\uB97C \uB9CE\uC774 \uBC1B\uC544\uB4E4\uC774\uAE30\uBCF4\uB2E4 \uC6B0\uC120\uC21C\uC704\uB97C \uC904\uC5EC \uBCF4\uC138\uC694. \uCDA9\uBD84\uD55C \uD734\uC2DD \uB4A4 \uB2E4\uC2DC \uAC80\uD1A0\uD558\uBA74 \uC2E4\uC218\uAC00 \uC904\uC5B4\uB4ED\uB2C8\uB2E4." }
    };
    const state = Math.abs(value) < 12 ? "transition" : value >= 78 ? "high" : value > 0 ? "rising" : value <= -60 ? "low" : "rest";
    return messages[key][state];
  }
  function buildBiorhythm(profile = null, now = /* @__PURE__ */ new Date()) {
    const today = localDate(now), hasBirth = Boolean(profile?.birthISO && /^\d{4}-\d{2}-\d{2}$/.test(profile.birthISO));
    const days = hasBirth ? dayNumber(today) - dayNumber(profile.birthISO) : 0;
    const values = Object.fromEntries(CYCLES.map((cycle) => [cycle.key, Math.round(cycleValue(days, cycle.period))]));
    const rhythms = CYCLES.map((cycle) => ({ key: cycle.key, label: cycle.label, period: cycle.period, color: cycle.color, value: values[cycle.key], status: phase(values[cycle.key]), advice: advice(cycle.key, values[cycle.key]) }));
    const score = Math.round((values.physical + values.emotional + values.intellectual + 300) / 6);
    const summary = score >= 70 ? "\uB9AC\uB4EC\uC774 \uACE0\uB974\uAC8C \uD750\uB974\uB2C8 \uBB34\uB9AC \uC5C6\uB294 \uC18D\uB3C4\uB97C \uC720\uC9C0\uD574 \uBCF4\uC138\uC694." : score >= 48 ? "\uD65C\uB825\uACFC \uD734\uC2DD\uC744 \uC801\uC808\uD788 \uB098\uB204\uBA74 \uD3B8\uC548\uD55C \uD558\uB8E8\uB97C \uBCF4\uB0B4\uAE30 \uC88B\uC544\uC694." : "\uC5D0\uB108\uC9C0\uB97C \uC544\uAEF4 \uC4F0\uACE0 \uC911\uC694\uD55C \uC77C\uC740 \uC5EC\uC720\uB97C \uB450\uACE0 \uC0B4\uD3B4\uBCF4\uC138\uC694.";
    const keywords = [values.physical >= 0 ? "\uD65C\uB825\uAD00\uB9AC" : "\uCDA9\uBD84\uD55C\uD734\uC2DD", values.emotional >= 20 ? "\uAC10\uC815\uC5EC\uC720" : values.emotional < 0 ? "\uB9C8\uC74C\uB3CC\uBD04" : "\uC548\uC815\uB9AC\uB4EC", values.intellectual >= 20 ? "\uC9D1\uC911\uC591\uD638" : values.intellectual < 0 ? "\uCC9C\uCC9C\uD788\uC815\uB9AC" : "\uCC28\uBD84\uD55C\uD310\uB2E8"];
    const dates = Array.from({ length: 15 }, (_, index) => index - 7);
    const series = CYCLES.map((cycle) => ({ ...cycle, points: dates.map((offset) => ({ offset, value: Math.round(cycleValue(days + offset, cycle.period)) })) }));
    const lowest = [...rhythms].sort((a, b) => a.value - b.value)[0];
    const periodIndex = Math.abs(days + lowest.period) % TWELVE_HOURS.length;
    const restPeriod = TWELVE_HOURS[periodIndex];
    const best = [...rhythms].sort((a, b) => b.value - a.value)[0];
    const dateText = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric", weekday: "long" }).format(now);
    let chart = null;
    if (hasBirth && profile?.time && profile.time !== "\uC2DC\uAC04 \uBAA8\uB984") try {
      chart = calculateSaju({ birthISO: profile.birthISO, time: profile.time, timeKnown: true, calendar: profile.calendar || "\uC591\uB825", gender: profile.gender, birthPlace: profile.birthPlace || "seoul" });
    } catch {
    }
    const birthTime = correctedBirthTimeLabel(chart, profile);
    return { date: today, dateText, birthISO: hasBirth ? profile.birthISO : null, birthTime, timePeriodId: chart?.timeCorrection?.periodId || null, hasBirth, days, score, summary, keywords, rhythms, series, restPeriod: `${restPeriod.name} (${restPeriod.range})`, bestActivity: best.key === "physical" ? "\uAC00\uBCBC\uC6B4 \uC0B0\uCC45\uC774\uB098 \uC2A4\uD2B8\uB808\uCE6D" : best.key === "emotional" ? "\uD3B8\uC548\uD55C \uB300\uD654\uB098 \uCDE8\uBBF8 \uC2DC\uAC04" : "\uC77D\uAE30\xB7\uC815\uB9AC\uCC98\uB7FC \uC9D1\uC911\uC774 \uD544\uC694\uD55C \uC77C", avoid: lowest.value <= -40 ? "\uACFC\uD55C \uC77C\uC815\uACFC \uB2A6\uC740 \uC2DC\uAC04\uAE4C\uC9C0 \uC774\uC5B4\uC9C0\uB294 \uD65C\uB3D9" : "\uD55C \uBC88\uC5D0 \uC5EC\uB7EC \uC77C\uC744 \uBAB0\uC544\uC11C \uCC98\uB9AC\uD558\uAE30", tip: "\uBAB8\uC758 \uC2E0\uD638\uB97C \uC0B4\uD53C\uBA70 \uD560 \uC77C\uACFC \uC274 \uC2DC\uAC04\uC744 \uD568\uAED8 \uACC4\uD68D\uD574 \uBCF4\uC138\uC694." };
  }

  // src/zodiac-fortune.js
  var ZODIACS = [
    { id: "rat", name: "\uC950", hanja: "\u5B50", tone: "\uAD00\uCC30\uACFC \uC720\uC5F0\uD568", strength: "\uC815\uBCF4\uB97C \uBE60\uB974\uAC8C \uC0B4\uD53C\uB294 \uAC10\uAC01", keywords: ["\uC720\uC5F0\uD55C\uC18C\uD1B5", "\uC791\uC740\uC131\uCDE8", "\uC18D\uB3C4\uC870\uC808"], color: "\uC9D9\uC740 \uB0A8\uC0C9", direction: "\uBD81\uCABD", activity: "\uC0C8 \uC815\uBCF4\uB97C \uC815\uB9AC\uD558\uACE0 \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uD574 \uBCF4\uC138\uC694." },
    { id: "ox", name: "\uC18C", hanja: "\u4E11", tone: "\uAFB8\uC900\uD568\uACFC \uC2E0\uB8B0", strength: "\uB9E1\uC740 \uC77C\uC744 \uCC28\uADFC\uD788 \uC774\uC5B4\uAC00\uB294 \uD798", keywords: ["\uAFB8\uC900\uD55C\uC2E4\uD589", "\uC2E0\uB8B0\uC313\uAE30", "\uC2E4\uC18D\uC810\uAC80"], color: "\uBCA0\uC774\uC9C0\uC0C9", direction: "\uBD81\uB3D9\uCABD", activity: "\uBBF8\uB904 \uB454 \uC77C \uD558\uB098\uB97C \uB05D\uAE4C\uC9C0 \uB9C8\uBB34\uB9AC\uD574 \uBCF4\uC138\uC694." },
    { id: "tiger", name: "\uD638\uB791\uC774", hanja: "\u5BC5", tone: "\uC6A9\uAE30\uC640 \uCD94\uC9C4\uB825", strength: "\uC0C8\uB85C\uC6B4 \uC77C\uC744 \uC2DC\uC791\uD558\uB294 \uACB0\uB2E8\uB825", keywords: ["\uC0C8\uB85C\uC6B4\uC2DC\uB3C4", "\uBD84\uBA85\uD55C\uBAA9\uD45C", "\uC5EC\uC720\uC788\uB294\uC18D\uB3C4"], color: "\uCD08\uB85D\uC0C9", direction: "\uB3D9\uBD81\uCABD", activity: "\uC0DD\uAC01\uD574 \uB454 \uACC4\uD68D\uC744 \uC791\uC740 \uCCAB \uB2E8\uACC4\uB85C \uC62E\uACA8 \uBCF4\uC138\uC694." },
    { id: "rabbit", name: "\uD1A0\uB07C", hanja: "\u536F", tone: "\uBC30\uB824\uC640 \uC870\uD654", strength: "\uC8FC\uBCC0\uC758 \uBD84\uC704\uAE30\uB97C \uC77D\uB294 \uC12C\uC138\uD568", keywords: ["\uBD80\uB4DC\uB7EC\uC6B4\uB300\uD654", "\uAD00\uACC4\uC758\uC628\uB3C4", "\uADE0\uD615\uCC3E\uAE30"], color: "\uC5F0\uBD84\uD64D\uC0C9", direction: "\uB3D9\uCABD", activity: "\uD3B8\uC548\uD55C \uC548\uBD80\uC640 \uAC10\uC0AC \uC778\uC0AC\uB97C \uAC74\uB124 \uBCF4\uC138\uC694." },
    { id: "dragon", name: "\uC6A9", hanja: "\u8FB0", tone: "\uD070 \uC2DC\uC57C\uC640 \uC790\uC2E0\uAC10", strength: "\uBAA9\uD45C\uB97C \uC138\uC6B0\uACE0 \uC0AC\uB78C\uC744 \uBAA8\uC73C\uB294 \uD798", keywords: ["\uAE30\uD68C\uD3EC\uCC29", "\uBC29\uD5A5\uC810\uAC80", "\uCC28\uBD84\uD55C\uD655\uC778"], color: "\uAE08\uC0C9", direction: "\uB3D9\uB0A8\uCABD", activity: "\uC911\uC694\uD55C \uBAA9\uD45C\uB97C \uAD6C\uCCB4\uC801\uC778 \uC77C\uC815\uC73C\uB85C \uB098\uB220 \uBCF4\uC138\uC694." },
    { id: "snake", name: "\uBC40", hanja: "\u5DF3", tone: "\uD1B5\uCC30\uACFC \uC2E0\uC911\uD568", strength: "\uC0C1\uD669\uC758 \uBCC0\uD654\uB97C \uC138\uBC00\uD558\uAC8C \uC0B4\uD53C\uB294 \uAC10\uAC01", keywords: ["\uAF3C\uAF3C\uD55C\uD655\uC778", "\uC9D1\uC911\uC591\uD638", "\uD55C\uAC78\uC74C\uC529"], color: "\uBCF4\uB77C\uC0C9", direction: "\uB0A8\uB3D9\uCABD", activity: "\uC870\uC6A9\uD788 \uC9D1\uC911\uD560 \uC2DC\uAC04\uC744 \uC815\uD574 \uC911\uC694\uD55C \uC77C\uC744 \uCC98\uB9AC\uD574 \uBCF4\uC138\uC694." },
    { id: "horse", name: "\uB9D0", hanja: "\u5348", tone: "\uD65C\uB825\uACFC \uAC1C\uBC29\uC131", strength: "\uC0AC\uB78C\uB4E4\uACFC \uC6C0\uC9C1\uC774\uBA70 \uAE30\uD68C\uB97C \uB9CC\uB4DC\uB294 \uC5D0\uB108\uC9C0", keywords: ["\uD65C\uAE30\uC788\uB294\uAD50\uB958", "\uAE30\uBD84\uC804\uD658", "\uC18D\uB3C4\uC870\uC808"], color: "\uC8FC\uD669\uC0C9", direction: "\uB0A8\uCABD", activity: "\uAC00\uBCBC\uC6B4 \uC0B0\uCC45\uC774\uB098 \uC9E7\uC740 \uB9CC\uB0A8\uC73C\uB85C \uD65C\uB825\uC744 \uB354\uD574 \uBCF4\uC138\uC694." },
    { id: "goat", name: "\uC591", hanja: "\u672A", tone: "\uC628\uD654\uD568\uACFC \uD611\uB825", strength: "\uC11C\uB85C\uC758 \uD544\uC694\uB97C \uC870\uC728\uD558\uB294 \uBC30\uB824", keywords: ["\uD611\uB825\uC758\uAE30\uD68C", "\uB9C8\uC74C\uB3CC\uBD04", "\uC2E4\uC18D\uC788\uB294\uC120\uD0DD"], color: "\uC5F0\uB450\uC0C9", direction: "\uB0A8\uC11C\uCABD", activity: "\uD63C\uC790 \uB9E1\uC740 \uC77C\uC740 \uC8FC\uBCC0\uACFC \uB098\uB204\uC5B4 \uC9C4\uD589\uD574 \uBCF4\uC138\uC694." },
    { id: "monkey", name: "\uC6D0\uC22D\uC774", hanja: "\u7533", tone: "\uC7AC\uCE58\uC640 \uC751\uC6A9\uB825", strength: "\uC0C1\uD669\uC5D0 \uB9DE\uB294 \uD574\uACB0\uCC45\uC744 \uCC3E\uB294 \uC21C\uBC1C\uB825", keywords: ["\uC720\uC5F0\uD55C\uC18C\uD1B5", "\uC544\uC774\uB514\uC5B4\uC815\uB9AC", "\uC791\uC740\uC131\uCDE8"], color: "\uD558\uB298\uC0C9", direction: "\uC11C\uB0A8\uCABD", activity: "\uB5A0\uC624\uB978 \uC544\uC774\uB514\uC5B4\uB97C \uBA54\uBAA8\uD558\uACE0 \uD558\uB098\uB97C \uACE8\uB77C \uC2E4\uD589\uD574 \uBCF4\uC138\uC694." },
    { id: "rooster", name: "\uB2ED", hanja: "\u9149", tone: "\uC815\uD655\uD568\uACFC \uC815\uB3C8", strength: "\uC138\uBD80\uB97C \uD655\uC778\uD558\uACE0 \uC644\uC131\uB3C4\uB97C \uB192\uC774\uB294 \uD798", keywords: ["\uAE30\uC900\uC815\uB9AC", "\uAF3C\uAF3C\uD55C\uD655\uC778", "\uB9C8\uBB34\uB9AC\uC9D1\uC911"], color: "\uD770\uC0C9", direction: "\uC11C\uCABD", activity: "\uC77C\uC815\uC774\uB098 \uBB38\uC11C\uB97C \uAC80\uD1A0\uD558\uACE0 \uBE60\uC9C4 \uBD80\uBD84\uC744 \uC815\uB9AC\uD574 \uBCF4\uC138\uC694." },
    { id: "dog", name: "\uAC1C", hanja: "\u620C", tone: "\uCC45\uC784\uAC10\uACFC \uC758\uB9AC", strength: "\uBBFF\uC74C\uC744 \uC9C0\uD0A4\uACE0 \uD568\uAED8\uD558\uB294 \uC0AC\uB78C\uC744 \uB3D5\uB294 \uD0DC\uB3C4", keywords: ["\uC57D\uC18D\uC9C0\uD0A4\uAE30", "\uB530\uB73B\uD55C\uAD00\uACC4", "\uADE0\uD615\uC788\uB294\uCC45\uC784"], color: "\uD669\uD1A0\uC0C9", direction: "\uBD81\uC11C\uCABD", activity: "\uC911\uC694\uD55C \uC57D\uC18D\uC744 \uCC59\uAE30\uACE0 \uBD80\uB2F4\uC740 \uB098\uB204\uC5B4 \uBCF4\uC138\uC694." },
    { id: "pig", name: "\uB3FC\uC9C0", hanja: "\u4EA5", tone: "\uB108\uADF8\uB7EC\uC6C0\uACFC \uC5EC\uC720", strength: "\uC0AC\uB78C\uACFC \uAE30\uD68C\uB97C \uD3B8\uC548\uD558\uAC8C \uBC1B\uC544\uB4E4\uC774\uB294 \uB9C8\uC74C", keywords: ["\uB9C8\uC74C\uC758\uC5EC\uC720", "\uC88B\uC740\uC778\uC5F0", "\uCC28\uBD84\uD55C\uD310\uB2E8"], color: "\uC9D9\uC740 \uCD08\uB85D\uC0C9", direction: "\uBD81\uBD81\uC11C\uCABD", activity: "\uC88B\uC544\uD558\uB294 \uC0AC\uB78C\uACFC \uD3B8\uC548\uD55C \uC2DD\uC0AC\uB098 \uB300\uD654\uB97C \uB098\uB220 \uBCF4\uC138\uC694." }
  ];
  var DAY_MS2 = 864e5;
  var BIRTH_YEAR_ADVICE = [
    "\uC313\uC544 \uC628 \uACBD\uD5D8\uC744 \uBC14\uD0D5\uC73C\uB85C \uC911\uC694\uD55C \uC120\uD0DD\uC744 \uCC28\uBD84\uD788 \uC0B4\uD3B4\uBCF4\uC138\uC694.",
    "\uC0C8 \uC81C\uC548\uC740 \uC870\uAC74\uC744 \uD655\uC778\uD55C \uB4A4 \uAC10\uB2F9\uD560 \uC218 \uC788\uB294 \uBC94\uC704\uBD80\uD130 \uC2DC\uC791\uD574 \uBCF4\uC138\uC694.",
    "\uC8FC\uBCC0\uACFC \uACC4\uD68D\uC744 \uB098\uB204\uBA74 \uB193\uCE5C \uC815\uBCF4\uC640 \uD604\uC2E4\uC801\uC778 \uB3C4\uC6C0\uC744 \uC5BB\uAE30 \uC88B\uC2B5\uB2C8\uB2E4.",
    "\uC9C0\uCD9C\uACFC \uC77C\uC815\uC744 \uD55C \uBC88 \uC815\uB9AC\uD558\uBA74 \uB9C8\uC74C\uC758 \uC5EC\uC720\uB97C \uB9CC\uB4DC\uB294 \uB370 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4.",
    "\uC775\uC219\uD55C \uAC15\uC810\uC744 \uAFB8\uC900\uD788 \uD65C\uC6A9\uD558\uACE0, \uBB34\uB9AC\uD55C \uBCC0\uD654\uB294 \uC791\uC740 \uB2E8\uACC4\uB85C \uB098\uB220 \uBCF4\uC138\uC694.",
    "\uC57D\uC18D\uACFC \uC6B0\uC120\uC21C\uC704\uB97C \uBD84\uBA85\uD788 \uD558\uBA74 \uAD00\uACC4\uC640 \uC77C\uC758 \uADE0\uD615\uC744 \uC7A1\uAE30 \uC88B\uC2B5\uB2C8\uB2E4."
  ];
  function validBirthDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = /* @__PURE__ */ new Date(`${value}T00:00:00Z`);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }
  function hash4(text) {
    let h = 2166136261;
    for (const ch of text) {
      h ^= ch.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function todayLocal(now) {
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }
  function scoreFor(text) {
    return 62 + hash4(text) % 34;
  }
  function makeAdvice(sign, score, day) {
    const money = score >= 82 ? `\uC2E4\uC18D\uC744 \uCC59\uAE38 \uAE30\uD68C\uAC00 \uC788\uC5B4\uC694. ${sign.strength}\uC744 \uC0B4\uB824 \uC81C\uC548\uC758 \uC870\uAC74\uC744 \uAF3C\uAF3C\uD788 \uD655\uC778\uD574 \uBCF4\uC138\uC694.` : `\uC9C0\uCD9C \uACC4\uD68D\uC744 \uBA3C\uC800 \uD655\uC778\uD558\uBA74 \uB9C8\uC74C\uC774 \uD3B8\uD569\uB2C8\uB2E4. \uC791\uC740 \uAE30\uD68C\uB3C4 \uC11C\uB450\uB974\uC9C0 \uB9D0\uACE0 \uC0B4\uD3B4\uBCF4\uC138\uC694.`;
    const work = score >= 78 ? `${sign.tone}\uC774 \uC77C\uC758 \uD750\uB984\uC5D0 \uB3C4\uC6C0\uC774 \uB420 \uC218 \uC788\uC5B4\uC694. \uC911\uC694\uD55C \uC77C\uC740 \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uD574 \uC9C4\uD589\uD574 \uBCF4\uC138\uC694.` : `\uD574\uC57C \uD560 \uC77C\uC744 \uC791\uAC8C \uB098\uB204\uC5B4 \uD558\uB098\uC529 \uB9C8\uBB34\uB9AC\uD574 \uBCF4\uC138\uC694. \uC8FC\uBCC0\uC758 \uC758\uACAC\uC744 \uB4E4\uC73C\uBA74 \uB193\uCE5C \uBD80\uBD84\uC744 \uCC3E\uAE30 \uC88B\uC2B5\uB2C8\uB2E4.`;
    const social = day % 2 === 0 ? `${sign.tone}\uC744 \uBC14\uD0D5\uC73C\uB85C \uB300\uD654\uB97C \uC774\uC5B4\uAC00 \uBCF4\uC138\uC694. \uC9E7\uC740 \uC548\uBD80\uB098 \uAD6C\uCCB4\uC801\uC778 \uAC10\uC0AC \uD45C\uD604\uC774 \uAD00\uACC4\uB97C \uBD80\uB4DC\uB7FD\uAC8C \uD569\uB2C8\uB2E4.` : `\uC0C1\uB300\uC758 \uC18D\uB3C4\uB97C \uC0B4\uD53C\uBA70 \uB9D0\uD558\uBA74 \uC624\uD574\uB97C \uC904\uC77C \uC218 \uC788\uC5B4\uC694. \uC57D\uC18D\uC740 \uC5EC\uC720 \uC788\uAC8C \uC870\uC728\uD574 \uBCF4\uC138\uC694.`;
    const health = score < 72 ? "\uC77C\uC815 \uC0AC\uC774\uC5D0 \uC9E7\uC740 \uD734\uC2DD\uC744 \uB123\uACE0 \uC218\uBA74 \uC2DC\uAC04\uC744 \uC9C0\uCF1C \uBCF4\uC138\uC694. \uBB34\uB9AC\uD55C \uACC4\uD68D\uC740 \uC904\uC5EC\uB3C4 \uAD1C\uCC2E\uC2B5\uB2C8\uB2E4." : "\uD65C\uB3D9\uD558\uAE30 \uBB34\uB09C\uD55C \uD750\uB984\uC774\uC5D0\uC694. \uAC00\uBCBC\uC6B4 \uC6C0\uC9C1\uC784\uACFC \uCDA9\uBD84\uD55C \uC218\uBD84 \uC12D\uCDE8\uB85C \uCEE8\uB514\uC158\uC744 \uC720\uC9C0\uD574 \uBCF4\uC138\uC694.";
    return [{ title: "\uC7AC\uBB3C\xB7\uAE08\uC804", score: scoreFor(`${sign.id}|${day}|money`), text: money }, { title: "\uC77C\xB7\uD559\uC5C5", score: scoreFor(`${sign.id}|${day}|work`), text: work }, { title: "\uB300\uC778\xB7\uC5F0\uC560", score: scoreFor(`${sign.id}|${day}|people`), text: social }, { title: "\uAC74\uAC15\xB7\uCEE8\uB514\uC158", score: scoreFor(`${sign.id}|${day}|health`), text: health }];
  }
  function getUserZodiac(profile) {
    if (!validBirthDate(profile?.birthISO)) return null;
    try {
      const timeKnown = Boolean(profile.time && profile.time !== "\uC2DC\uAC04 \uBAA8\uB984");
      const chart = calculateSaju({ birthISO: profile.birthISO, time: timeKnown ? profile.time : "00:00", timeKnown, calendar: profile.calendar || "\uC591\uB825", gender: profile.gender, birthPlace: profile.birthPlace || "seoul" });
      return ZODIACS.find((sign) => sign.hanja === chart.pillars.year[1]) || null;
    } catch {
      return null;
    }
  }
  function buildZodiacFortune(zodiacId = "rat", profile = null, now = /* @__PURE__ */ new Date()) {
    const sign = ZODIACS.find((item) => item.id === zodiacId) || ZODIACS[0];
    const date = todayLocal(now), hasBirth = validBirthDate(profile?.birthISO);
    const birthYear = hasBirth ? Number(profile.birthISO.slice(0, 4)) : null;
    const day = Math.floor(Date.UTC(...date.split("-").map(Number).map((v, i) => i === 1 ? v - 1 : v)) / DAY_MS2);
    const score = scoreFor(`${date}|${sign.id}|${birthYear || "guest"}`);
    const summary = score >= 84 ? "\uCC28\uBD84\uD788 \uC6C0\uC9C1\uC774\uBA74 \uC791\uC740 \uC131\uACFC\uB97C \uB9CC\uB4E4\uAE30 \uC88B\uC740 \uD558\uB8E8\uC608\uC694." : score >= 73 ? "\uC8FC\uBCC0\uACFC \uD638\uD761\uC744 \uB9DE\uCD94\uBA70 \uC2E4\uC18D\uC744 \uC0B4\uD53C\uAE30 \uC88B\uC740 \uB0A0\uC774\uC5D0\uC694." : "\uC18D\uB3C4\uB97C \uB0AE\uCD94\uACE0 \uC911\uC694\uD55C \uC77C\uBD80\uD130 \uC815\uB9AC\uD558\uBA74 \uD55C\uACB0 \uD3B8\uC548\uD574\uC694.";
    const zodiacIndex = ZODIACS.findIndex((item) => item.id === sign.id);
    const baseYear = 1956 + (zodiacIndex - 8 + 12) % 12;
    const latestYear = baseYear + 12 * Math.floor((2004 - baseYear) / 12);
    const bornYears = Array.from({ length: 5 }, (_, i) => latestYear - 12 * i);
    const adviceOffset = hash4(`${date}|${sign.id}|year-advice`) % BIRTH_YEAR_ADVICE.length;
    const birthYears = bornYears.map((year, index) => ({ year, score: scoreFor(`${date}|${sign.id}|${year}`), advice: BIRTH_YEAR_ADVICE[(index + adviceOffset) % BIRTH_YEAR_ADVICE.length] }));
    const hour = TWELVE_HOURS[hash4(`${date}|${sign.id}|hour`) % TWELVE_HOURS.length];
    const fields = makeAdvice(sign, score, day);
    const ownSign = getUserZodiac(profile);
    return { date, dateText: new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric", weekday: "long" }).format(now), sign, score, summary, keywords: sign.keywords, fields, birthYears, hour: `${hour.name} (${hour.range})`, color: sign.color, direction: sign.direction, activity: sign.activity, ownZodiac: ownSign?.id || null, birthYear, hasBirth };
  }

  // src/daily-reading.js
  var READINGS = [
    { category: "\uB9C8\uC74C\uAC00\uC9D0", quote: "\uC870\uAE08 \uCC9C\uCC9C\uD788 \uAC00\uB3C4, \uB0B4\uAC00 \uBC14\uB77C\uBCF4\uB294 \uBC29\uD5A5\uC744 \uC783\uC9C0 \uC54A\uC73C\uBA74 \uAD1C\uCC2E\uC2B5\uB2C8\uB2E4.", lesson: "\uC18D\uB3C4\uB294 \uB9E4\uC77C \uAC19\uC744 \uC218 \uC5C6\uC5B4\uC694. \uC624\uB298 \uD560 \uC218 \uC788\uB294 \uB9CC\uD07C\uC744 \uC54C\uC544\uCC28\uB9AC\uBA74 \uC870\uAE09\uD568 \uB300\uC2E0 \uAFB8\uC900\uD568\uC744 \uC120\uD0DD\uD558\uAE30 \uC26C\uC6CC\uC9D1\uB2C8\uB2E4. \uC791\uC740 \uC9C4\uC804\uB3C4 \uD558\uB8E8\uB97C \uCC44\uC6B0\uB294 \uC758\uBBF8 \uC788\uB294 \uAC78\uC74C\uC785\uB2C8\uB2E4.", point: "\uC624\uB298 \uAF2D \uD560 \uC77C \uD558\uB098\uB97C \uC815\uD558\uACE0, \uB098\uBA38\uC9C0\uB294 \uC5EC\uC720 \uC788\uAC8C \uC0B4\uD3B4\uBCF4\uC138\uC694.", question: "\uC624\uB298 \uB098\uB97C \uC870\uAE08 \uB354 \uD3B8\uC548\uD558\uAC8C \uB9CC\uB4E0 \uC77C\uC740 \uBB34\uC5C7\uC778\uAC00\uC694?", checks: ["\uB530\uB73B\uD55C \uBB3C \uD55C \uC794 \uB9C8\uC2DC\uAE30", "\uACE0\uB9C8\uC6E0\uB358 \uC77C \uD55C \uAC00\uC9C0 \uB5A0\uC62C\uB9AC\uAE30", "5\uBD84 \uC815\uB3C4 \uD654\uBA74\uC5D0\uC11C \uB208 \uB5BC\uAE30"], keywords: ["\uCC28\uBD84\uD55C\uD558\uB8E8", "\uC791\uC740\uC5EC\uC720", "\uB9C8\uC74C\uC815\uB3C8"] },
    { category: "\uAD00\uACC4", quote: "\uC798 \uB4E4\uC5B4\uC8FC\uB294 \uB9C8\uC74C\uC740 \uB54C\uB85C \uAC00\uC7A5 \uB2E4\uC815\uD55C \uB300\uB2F5\uC774 \uB429\uB2C8\uB2E4.", lesson: "\uC0C1\uB300\uC758 \uB9D0\uC744 \uB05D\uAE4C\uC9C0 \uB4E3\uB294 \uC21C\uAC04 \uB300\uD654\uC758 \uC18D\uB3C4\uAC00 \uD55C\uACB0 \uBD80\uB4DC\uB7EC\uC6CC\uC9D1\uB2C8\uB2E4. \uBC14\uB85C \uD574\uACB0\uCC45\uC744 \uB0B4\uB193\uC9C0 \uC54A\uC544\uB3C4, \uACC1\uC5D0\uC11C \uB4E4\uC5B4\uC8FC\uB294 \uD0DC\uB3C4\uB9CC\uC73C\uB85C \uB9C8\uC74C\uC774 \uC804\uD574\uC9C8 \uC218 \uC788\uC5B4\uC694.", point: "\uB300\uD654 \uC911 \uD55C \uBC88\uC740 \uC9C8\uBB38\uBCF4\uB2E4 \uC0C1\uB300\uC758 \uB9D0\uC744 \uADF8\uB300\uB85C \uB418\uC9DA\uC5B4 \uBCF4\uC138\uC694.", question: "\uC624\uB298 \uB204\uAD6C\uC758 \uC774\uC57C\uAE30\uB97C \uC870\uAE08 \uB354 \uADC0 \uAE30\uC6B8\uC5EC \uB4E3\uACE0 \uC2F6\uB098\uC694?", checks: ["\uC548\uBD80\uB97C \uBA3C\uC800 \uBB3B\uAE30", "\uACE0\uB9C8\uC6B4 \uB9C8\uC74C\uC744 \uC9E7\uAC8C \uC804\uD558\uAE30", "\uB300\uD654 \uC911 \uC7A0\uC2DC \uD734\uB300\uC804\uD654 \uB0B4\uB824\uB450\uAE30"], keywords: ["\uB530\uB73B\uD55C\uACBD\uCCAD", "\uB9C8\uC74C\uC787\uAE30", "\uBD80\uB4DC\uB7EC\uC6B4\uB300\uD654"] },
    { category: "\uBC30\uC6C0", quote: "\uC791\uC740 \uD638\uAE30\uC2EC \uD558\uB098\uAC00 \uC624\uB298\uC758 \uC2DC\uC57C\uB97C \uB113\uD600 \uC90D\uB2C8\uB2E4.", lesson: "\uC0C8\uB85C\uC6B4 \uAC83\uC744 \uD06C\uAC8C \uC2DC\uC791\uD558\uC9C0 \uC54A\uC544\uB3C4 \uAD1C\uCC2E\uC2B5\uB2C8\uB2E4. \uAD81\uAE08\uD588\uB358 \uB2E8\uC5B4\uB97C \uCC3E\uC544\uBCF4\uAC70\uB098 \uC775\uC219\uD55C \uAE38\uC744 \uB2E4\uB974\uAC8C \uBC14\uB77C\uBCF4\uB294 \uC77C\uB3C4 \uBC30\uC6C0\uC774 \uB420 \uC218 \uC788\uC5B4\uC694.", point: "\uB9C8\uC74C\uC5D0 \uB0A8\uC740 \uC9C8\uBB38 \uD558\uB098\uB97C \uBA54\uBAA8\uD574 \uB450\uACE0 \uC9E7\uAC8C \uC54C\uC544\uBCF4\uC138\uC694.", question: "\uC694\uC998 \uC0C8\uB86D\uAC8C \uC54C\uACE0 \uC2F6\uC5B4\uC9C4 \uAC83\uC740 \uBB34\uC5C7\uC778\uAC00\uC694?", checks: ["\uAD81\uAE08\uD55C \uAC83 \uD558\uB098 \uCC3E\uC544\uBCF4\uAE30", "\uBC30\uC6B4 \uC810 \uD55C \uC904 \uAE30\uB85D\uD558\uAE30", "\uC775\uC219\uD55C \uC77C\uC5D0\uC11C \uB2E4\uB978 \uC810 \uBC1C\uACAC\uD558\uAE30"], keywords: ["\uC791\uC740\uD638\uAE30\uC2EC", "\uC0C8\uB85C\uC6B4\uC2DC\uC120", "\uAFB8\uC900\uD55C\uBC30\uC6C0"] },
    { category: "\uD734\uC2DD", quote: "\uC7A0\uC2DC \uBA48\uCD94\uC5B4 \uC228\uC744 \uACE0\uB974\uB294 \uC2DC\uAC04\uB3C4 \uC55E\uC73C\uB85C \uB098\uC544\uAC00\uB294 \uC77C\uC785\uB2C8\uB2E4.", lesson: "\uC27C\uC740 \uD574\uC57C \uD560 \uC77C\uC744 \uD53C\uD558\uB294 \uC2DC\uAC04\uC774 \uC544\uB2C8\uB77C \uB2E4\uC2DC \uC9D1\uC911\uD560 \uD798\uC744 \uB3CC\uBCF4\uB294 \uC2DC\uAC04\uC785\uB2C8\uB2E4. \uC7A0\uAE50 \uCC3D\uBC16\uC744 \uBCF4\uAC70\uB098 \uC5B4\uAE68\uB97C \uD3B4\uB294 \uAC83\uB9CC\uC73C\uB85C\uB3C4 \uC0DD\uAC01\uC774 \uC815\uB3C8\uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4.", point: "\uC77C\uC815 \uC0AC\uC774\uC5D0 \uC9E7\uC740 \uBE48\uCE78\uC744 \uD558\uB098 \uB9C8\uB828\uD574 \uBCF4\uC138\uC694.", question: "\uC624\uB298 \uB0B4 \uBAB8\uACFC \uB9C8\uC74C\uC774 \uBC14\uB77C\uB294 \uD734\uC2DD\uC740 \uC5B4\uB5A4 \uBAA8\uC2B5\uC778\uAC00\uC694?", checks: ["\uCC3D\uAC00\uC5D0\uC11C \uCC9C\uCC9C\uD788 \uC228 \uC26C\uAE30", "\uC5B4\uAE68\uC640 \uBAA9 \uAC00\uBCCD\uAC8C \uD480\uAE30", "\uC7A0\uB4E4\uAE30 \uC804 \uD654\uBA74 \uC0AC\uC6A9 \uC904\uC774\uAE30"], keywords: ["\uCDA9\uBD84\uD55C\uC27C", "\uD638\uD761\uACE0\uB974\uAE30", "\uC5D0\uB108\uC9C0\uB3CC\uBD04"] },
    { category: "\uC77C\uC0C1", quote: "\uC644\uBCBD\uD55C \uD558\uB8E8\uBCF4\uB2E4, \uB2E4\uC2DC \uC2DC\uC791\uD560 \uC218 \uC788\uB294 \uD558\uB8E8\uB97C \uB9CC\uB4E4\uC5B4 \uBCF4\uC138\uC694.", lesson: "\uACC4\uD68D\uC774 \uC5B4\uAE0B\uB098\uB294 \uB0A0\uC5D0\uB3C4 \uB2E4\uC74C \uC120\uD0DD\uC740 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4. \uC791\uC740 \uC77C\uC744 \uD558\uB098 \uB9C8\uBB34\uB9AC\uD558\uAC70\uB098 \uC7A0\uC2DC \uC26C\uC5B4 \uAC00\uB294 \uAC83\uBD80\uD130 \uB2E4\uC2DC \uD750\uB984\uC744 \uB9CC\uB4E4 \uC218 \uC788\uC5B4\uC694.", point: "\uBBF8\uB904 \uB454 \uC77C \uC911 5\uBD84 \uC548\uC5D0 \uC2DC\uC791\uD560 \uC218 \uC788\uB294 \uAC83\uC744 \uACE8\uB77C \uBCF4\uC138\uC694.", question: "\uC624\uB298 \uB2E4\uC2DC \uC2DC\uC791\uD574 \uBCF4\uACE0 \uC2F6\uC740 \uC791\uC740 \uC77C\uC740 \uBB34\uC5C7\uC778\uAC00\uC694?", checks: ["\uC791\uC740 \uD560 \uC77C \uD558\uB098 \uB05D\uB0B4\uAE30", "\uC8FC\uBCC0 \uD55C \uACF3 \uC815\uB3C8\uD558\uAE30", "\uB0B4\uC77C\uC758 \uCCAB \uC21C\uC11C\uB97C \uC801\uC5B4\uB450\uAE30"], keywords: ["\uB2E4\uC2DC\uC2DC\uC791", "\uC791\uC740\uC644\uC131", "\uC624\uB298\uC758\uADE0\uD615"] }
  ];
  function hash5(text) {
    let h = 2166136261;
    for (const ch of text) {
      h ^= ch.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function getDailyReading(index = 0, now = /* @__PURE__ */ new Date()) {
    const dayText = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric", weekday: "long" }).format(now);
    const parts = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
    const dateKey = `${parts.find((p) => p.type === "year").value}-${parts.find((p) => p.type === "month").value}-${parts.find((p) => p.type === "day").value}`;
    const current = READINGS[(Number(index) % READINGS.length + READINGS.length) % READINGS.length];
    const hour = TWELVE_HOURS[hash5(`${dateKey}|${index}|rest`) % TWELVE_HOURS.length];
    return { ...current, index: Number(index), dateText: dayText, hourLabel: `${hour.name} (${hour.range})` };
  }

  // src/almanac.js
  var import_manseryeok3 = __toESM(require_dist(), 1);
  var STEMS2 = ["\u7532", "\u4E59", "\u4E19", "\u4E01", "\u620A", "\u5DF1", "\u5E9A", "\u8F9B", "\u58EC", "\u7678"];
  var BRANCHES2 = ["\u5B50", "\u4E11", "\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5"];
  var STEM_KO = ["\uAC11", "\uC744", "\uBCD1", "\uC815", "\uBB34", "\uAE30", "\uACBD", "\uC2E0", "\uC784", "\uACC4"];
  var BRANCH_KO = ["\uC790", "\uCD95", "\uC778", "\uBB18", "\uC9C4", "\uC0AC", "\uC624", "\uBBF8", "\uC2E0", "\uC720", "\uC220", "\uD574"];
  var DIRECTIONS = ["\uB3D9\uCABD", "\uB0A8\uB3D9\uCABD", "\uB0A8\uCABD", "\uB0A8\uC11C\uCABD", "\uC11C\uCABD", "\uBD81\uC11C\uCABD", "\uBD81\uCABD", "\uBD81\uB3D9\uCABD"];
  var KEYWORD_PAIRS = [["\uC548\uC815\uD750\uB984", "\uBB38\uC11C\uC810\uAC80"], ["\uAC00\uBCBC\uC6B4\uC57D\uC18D", "\uCC28\uBD84\uD55C\uC900\uBE44"], ["\uACC4\uD68D\uC815\uB9AC", "\uC791\uC740\uC2DC\uC791"], ["\uC5EC\uC720\uC788\uB294\uC120\uD0DD", "\uAD00\uACC4\uC0B4\uD53C\uAE30"], ["\uC2E4\uC18D\uD655\uC778", "\uADE0\uD615\uC7A1\uAE30"], ["\uC815\uB3C8\uACFC\uD734\uC2DD", "\uAF3C\uAF3C\uD55C\uD655\uC778"]];
  function hash6(text) {
    let h = 2166136261;
    for (const ch of text) {
      h ^= ch.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function validIso(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const d = /* @__PURE__ */ new Date(`${value}T00:00:00Z`);
    return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value;
  }
  function isoToday(now) {
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }
  function periodAt(seed, offset = 0) {
    return TWELVE_HOURS[(seed + offset) % TWELVE_HOURS.length];
  }
  function buildAlmanac(dateISO = isoToday(/* @__PURE__ */ new Date())) {
    if (!validIso(dateISO)) dateISO = isoToday(/* @__PURE__ */ new Date());
    const [year, month, day] = dateISO.split("-").map(Number);
    const date = /* @__PURE__ */ new Date(`${dateISO}T12:00:00`);
    const chart = calculateSaju({ birthISO: dateISO, calendar: "\uC591\uB825", timeKnown: false });
    const dayPillar = chart.pillars.day;
    const dayHangul = `${STEM_KO[STEMS2.indexOf(dayPillar[0])]}${BRANCH_KO[BRANCHES2.indexOf(dayPillar[1])]}`;
    const lunar = (0, import_manseryeok3.solarToLunar)(year, month, day);
    const lunarText = `${lunar.isLeapMonth ? "\uC724" : ""}\uC74C\uB825 ${lunar.year}\uB144 ${lunar.month}\uC6D4 ${lunar.day}\uC77C`;
    const noHands = [9, 10, 19, 20, 29, 30].includes(lunar.day);
    const seed = hash6(`${dateISO}|${dayPillar}|${lunar.month}-${lunar.day}`);
    const score = 60 + seed % 36;
    const summary = score >= 84 ? "\uCC28\uBD84\uD788 \uC815\uB9AC\uD558\uACE0 \uC57D\uC18D\uC744 \uC7A1\uAE30 \uBB34\uB09C\uD55C \uB0A0\uC774\uC5D0\uC694." : score >= 72 ? "\uACC4\uD68D\uC744 \uC0B4\uD53C\uBA70 \uC791\uC740 \uC77C\uC744 \uC9C4\uD589\uD558\uAE30 \uC88B\uC740 \uD750\uB984\uC774\uC5D0\uC694." : "\uC11C\uB450\uB974\uAE30\uBCF4\uB2E4 \uC5EC\uC720\uB97C \uB450\uACE0 \uC77C\uC815\uC744 \uC870\uC815\uD558\uBA74 \uD3B8\uC548\uD574\uC694.";
    const keywords = [...KEYWORD_PAIRS[(seed >>> 4) % KEYWORD_PAIRS.length], noHands ? "\uAC00\uBCBC\uC6B4\uC774\uB3D9" : "\uC18D\uB3C4\uC870\uC808"];
    const fields = [
      { title: "\uC774\uC0AC\xB7\uC774\uB3D9", offset: (seed >>> 3) % 13 - 6, text: noHands ? "\uC774\uB3D9\uC774\uB098 \uC57D\uC18D\uC744 \uC7A1\uC744 \uB54C \uBD80\uB2F4\uC744 \uB35C \uB290\uB084 \uC218 \uC788\uB294 \uB0A0\uB85C \uC804\uD574\uC9D1\uB2C8\uB2E4. \uC900\uBE44\uBB3C\uACFC \uC774\uB3D9 \uC2DC\uAC04\uC744 \uBBF8\uB9AC \uD655\uC778\uD574 \uBCF4\uC138\uC694." : "\uC774\uB3D9 \uACC4\uD68D\uC740 \uC5EC\uC720\uB97C \uB450\uACE0 \uD655\uC778\uD558\uBA74 \uC88B\uC2B5\uB2C8\uB2E4. \uC911\uC694\uD55C \uC77C\uC815\uC740 \uAD50\uD1B5\uACFC \uC900\uBE44 \uC2DC\uAC04\uC744 \uD568\uAED8 \uC0B4\uD3B4\uBCF4\uC138\uC694." },
      { title: "\uACC4\uC57D\xB7\uBB38\uC11C", offset: (seed >>> 7) % 13 - 6, text: "\uBB38\uC11C\uC758 \uC138\uBD80 \uC870\uAC74\uACFC \uB0A0\uC9DC\uB97C \uAF3C\uAF3C\uD788 \uC0B4\uD3B4\uBCF4\uC138\uC694. \uACB0\uC815\uC774 \uAE09\uD558\uC9C0 \uC54A\uB2E4\uBA74 \uD55C \uBC88 \uB354 \uC77D\uACE0 \uD655\uC778\uD558\uB294 \uD0DC\uB3C4\uAC00 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4." },
      { title: "\uB9CC\uB0A8\xB7\uC57D\uC18D", offset: (seed >>> 11) % 13 - 6, text: "\uD3B8\uC548\uD55C \uB300\uD654\uC640 \uC548\uBD80\uB97C \uB098\uB204\uAE30 \uBB34\uB09C\uD55C \uD750\uB984\uC774\uC5D0\uC694. \uC57D\uC18D \uC2DC\uAC04\uACFC \uC11C\uB85C\uC758 \uAE30\uB300\uB97C \uAC04\uB2E8\uD788 \uB9DE\uCDB0 \uBCF4\uC138\uC694." },
      { title: "\uC815\uB9AC\xB7\uC2DC\uC791", offset: (seed >>> 15) % 13 - 6, text: "\uC8FC\uBCC0\uC774\uB098 \uC0DD\uAC01\uC744 \uC815\uB3C8\uD558\uACE0 \uC791\uC740 \uC77C\uC744 \uC2DC\uC791\uD574 \uBCF4\uAE30 \uC88B\uC2B5\uB2C8\uB2E4. \uD070 \uACC4\uD68D\uC740 \uC2E4\uD589\uD560 \uC218 \uC788\uB294 \uB2E8\uACC4\uB85C \uB098\uB220 \uBCF4\uC138\uC694." }
    ].map((item) => {
      const fieldScore = Math.max(0, Math.min(100, score + item.offset));
      return { ...item, score: fieldScore, rating: fieldScore >= 76 ? "\uC88B\uC74C" : fieldScore >= 55 ? "\uBB34\uB09C" : "\uCC38\uACE0" };
    });
    const lucky = periodAt(seed % TWELVE_HOURS.length), avoid = periodAt((seed % TWELVE_HOURS.length + 5) % TWELVE_HOURS.length);
    const tips = ["\uC911\uC694\uD55C \uC57D\uC18D\uC740 \uC774\uB3D9 \uC2DC\uAC04\uAE4C\uC9C0 \uB109\uB109\uD788 \uC7A1\uC544 \uBCF4\uC138\uC694.", "\uACB0\uC815 \uC804\uC5D0\uB294 \uC870\uAC74\uACFC \uC77C\uC815\uC744 \uD55C \uBC88 \uB354 \uD655\uC778\uD574 \uBCF4\uC138\uC694.", "\uD560 \uC77C\uC744 \uC791\uC740 \uC21C\uC11C\uB85C \uC815\uB9AC\uD558\uBA74 \uB9C8\uC74C\uC774 \uD55C\uACB0 \uAC00\uBCBC\uC6CC\uC9D1\uB2C8\uB2E4.", "\uBCC0\uC218\uAC00 \uC0DD\uACA8\uB3C4 \uC5EC\uC720 \uC788\uAC8C \uC870\uC815\uD560 \uC218 \uC788\uB3C4\uB85D \uBE48 \uC2DC\uAC04\uC744 \uB0A8\uACA8 \uB450\uC138\uC694."];
    const dateText = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric", weekday: "long" }).format(date);
    return { dateISO, dateText, solarText: `\uC591\uB825 ${year}\uB144 ${month}\uC6D4 ${day}\uC77C`, lunarText, dayPillar, dayHangul, noHands, score, summary, keywords, fields, luckyTime: `${lucky.name} (${lucky.range})`, avoidTime: `${avoid.name} (${avoid.range})`, direction: DIRECTIONS[seed % DIRECTIONS.length], tip: tips[(seed >>> 20) % tips.length] };
  }

  // src/share-card.js
  var CARD_SIZE = { width: 1080, height: 1920 };
  var FONT_DO_HYEON = '"DoHyeonLocal"';
  var FONT_SERIF = '"NotoSerifKRLocal", "Noto Serif KR", "Apple SD Gothic Neo", "Malgun Gothic", serif';
  var FONT_SANS = '"NotoSansKRLocal", "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
  var FONT_STACK = FONT_SANS;
  var ELEMENT_COLORS = { \uBAA9: "#4f8b66", \uD654: "#d66b55", \uD1A0: "#bd9851", \uAE08: "#8c9ba6", \uC218: "#577da2" };
  var zodiacFontsPromise;
  var LOCAL_FONT_FACES = [
    { family: "DoHyeonLocal", url: "/fonts/DoHyeon-Regular.ttf", weight: "400" },
    { family: "NotoSerifKRLocal", url: "/fonts/NotoSerifKR-Korean-Variable.woff2", weight: "700 900", unicodeRange: "U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7A3, U+D7B0-D7FF" },
    { family: "NotoSerifKRLocal", url: "/fonts/NotoSerifKR-Latin-Variable.woff2", weight: "700 900", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" },
    { family: "NotoSansKRLocal", url: "/fonts/NotoSansKR-Korean-Variable.woff2", weight: "500 700", unicodeRange: "U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7A3, U+D7B0-D7FF" },
    { family: "NotoSansKRLocal", url: "/fonts/NotoSansKR-Latin-Variable.woff2", weight: "500 700", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }
  ];
  function ensureZodiacFonts() {
    if (!document.fonts || typeof FontFace === "undefined") return Promise.resolve();
    if (!zodiacFontsPromise) zodiacFontsPromise = (async () => {
      await Promise.all(LOCAL_FONT_FACES.map(async ({ family, url, weight, unicodeRange }) => {
        const face = new FontFace(family, `url("${url}")`, { weight, ...unicodeRange ? { unicodeRange } : {} });
        document.fonts.add(await face.load());
      }));
      await Promise.all([
        document.fonts.load('400 48px "DoHyeonLocal"'),
        document.fonts.load('900 118px "NotoSerifKRLocal"'),
        document.fonts.load('500 30px "NotoSansKRLocal"'),
        document.fonts.load('700 36px "NotoSansKRLocal"')
      ]);
      await document.fonts.ready;
    })();
    return zodiacFontsPromise;
  }
  var ZODIAC_IMAGE_BY_EMOJI = { "\u{1F42D}": "rat", "\u{1F42E}": "ox", "\u{1F42F}": "tiger", "\u{1F430}": "rabbit", "\u{1F409}": "dragon", "\u{1F40D}": "snake", "\u{1F434}": "horse", "\u{1F411}": "sheep", "\u{1F435}": "monkey", "\u{1F414}": "rooster", "\u{1F436}": "dog", "\u{1F437}": "pig" };
  var ZODIAC_IMAGE_BY_NAME = { \uC950: "rat", rat: "rat", \uC18C: "ox", ox: "ox", \uD638\uB791\uC774: "tiger", tiger: "tiger", \uD1A0\uB07C: "rabbit", rabbit: "rabbit", \uC6A9: "dragon", dragon: "dragon", \uBC40: "snake", snake: "snake", \uB9D0: "horse", horse: "horse", \uC591: "sheep", sheep: "sheep", goat: "sheep", \uC6D0\uC22D\uC774: "monkey", monkey: "monkey", \uB2ED: "rooster", rooster: "rooster", \uAC1C: "dog", dog: "dog", \uB3FC\uC9C0: "pig", pig: "pig" };
  async function loadZodiacImage(data) {
    const label = String(data.subtitle || data.title || "").trim().toLowerCase();
    const name = ZODIAC_IMAGE_BY_EMOJI[data.emoji] || Object.entries(ZODIAC_IMAGE_BY_NAME).find(([sign]) => label.includes(sign))?.[1];
    if (!name) return null;
    try {
      const image = new Image();
      const loaded = new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
      });
      image.src = new URL(`/images/zodiac/${name}.png`, document.location.origin).href;
      if (image.decode) await image.decode();
      else await loaded;
      return image;
    } catch {
      return null;
    }
  }
  function roundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(x, y, width, height, radius);
      return;
    }
    const r = Math.min(radius, width / 2, height / 2);
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.arcTo(x + width, y, x + width, y + r, r);
    ctx.lineTo(x + width, y + height - r);
    ctx.arcTo(x + width, y + height, x + width - r, y + height, r);
    ctx.lineTo(x + r, y + height);
    ctx.arcTo(x, y + height, x, y + height - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
  }
  function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
    const words = [...String(text || "")];
    let line = "", lines = [];
    for (const character of words) {
      const next = line + character;
      if (line && ctx.measureText(next).width > maxWidth) {
        lines.push(line);
        line = character;
      } else line = next;
    }
    if (line) lines.push(line);
    if (lines.length > maxLines) lines = [...lines.slice(0, maxLines - 1), `${lines[maxLines - 1].slice(0, -1)}\u2026`];
    lines.forEach((item, index) => ctx.fillText(item, x, y + index * lineHeight));
    return lines.length;
  }
  function wrapWords(ctx, text, x, y, maxWidth, lineHeight) {
    const words = String(text || "").trim().split(/\s+/u).filter(Boolean);
    const lines = [];
    let line = "";
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(next).width > maxWidth) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    if (line) lines.push(line);
    lines.forEach((item, index) => ctx.fillText(item, x, y + index * lineHeight));
    return lines.length;
  }
  function drawFallback(ctx, type) {
    ctx.fillStyle = type === "compatibility" ? "#FDF4F2" : "#FBF7EF";
    ctx.fillRect(0, 0, CARD_SIZE.width, CARD_SIZE.height);
    if (type === "zodiac") return;
    ctx.strokeStyle = type === "compatibility" ? "#d9a7a2" : "#aeb99c";
    ctx.lineWidth = 3;
    ctx.strokeRect(38, 38, CARD_SIZE.width - 76, CARD_SIZE.height - 76);
    ctx.lineWidth = 1;
    ctx.strokeRect(52, 52, CARD_SIZE.width - 104, CARD_SIZE.height - 104);
    ctx.fillStyle = type === "compatibility" ? "#d9a7a2" : "#aeb99c";
    for (const [x, y] of [[85, 85], [995, 85], [85, 1835], [995, 1835]]) {
      ctx.beginPath();
      ctx.arc(x, y, 14, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  async function drawBackground(ctx, type) {
    const path = type === "compatibility" ? "/images/card-bg/gunghap-bg.png" : "/images/card-bg/saju-zodiac-bg.png";
    try {
      const image = new Image();
      const loaded = new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
      });
      image.src = new URL(path, document.location.origin).href;
      if (image.decode) await image.decode();
      else await loaded;
      ctx.save();
      try {
        ctx.filter = type === "zodiac" ? "contrast(1.15) saturate(1.18) brightness(0.97)" : "none";
        ctx.drawImage(image, 0, 0, CARD_SIZE.width, CARD_SIZE.height);
      } finally {
        ctx.filter = "none";
        ctx.restore();
      }
    } catch {
      drawFallback(ctx, type);
    }
  }
  function drawElements(ctx, elements = {}, centerX = 540, centerY = 1220, radius = 210) {
    const points = ["\uBAA9", "\uD654", "\uD1A0", "\uAE08", "\uC218"].map((key, index) => {
      const angle = -Math.PI / 2 + index * Math.PI * 2 / 5;
      return { key, x: centerX + Math.cos(angle) * radius, y: centerY + Math.sin(angle) * radius };
    });
    ctx.strokeStyle = "#927c68";
    ctx.lineWidth = 8;
    for (let index = 0; index < points.length; index++) {
      const first = points[index], second = points[(index + 1) % points.length];
      ctx.beginPath();
      ctx.moveTo(first.x, first.y);
      ctx.lineTo(second.x, second.y);
      ctx.stroke();
    }
    for (const point of points) {
      ctx.beginPath();
      ctx.arc(point.x, point.y, 66, 0, Math.PI * 2);
      ctx.fillStyle = "#fffaf2";
      ctx.fill();
      ctx.strokeStyle = ELEMENT_COLORS[point.key];
      ctx.lineWidth = 8;
      ctx.stroke();
      ctx.fillStyle = "#423d36";
      ctx.font = `700 42px ${FONT_STACK}`;
      ctx.textAlign = "center";
      ctx.fillText(point.key, point.x, point.y + 11);
      ctx.font = `600 30px ${FONT_STACK}`;
      ctx.fillText(String(elements[point.key] || 0), point.x, point.y + 46);
    }
  }
  function drawZodiacRibbon(ctx, text) {
    const points = [[280, 203], [310, 155], [770, 155], [800, 203], [770, 251], [310, 251]];
    ctx.save();
    ctx.shadowColor = "rgba(54,43,25,.2)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;
    ctx.beginPath();
    points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    ctx.fillStyle = "#0F4C3A";
    ctx.fill();
    ctx.strokeStyle = "#D4AF37";
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.beginPath();
    ctx.moveTo(300, 203);
    ctx.lineTo(324, 167);
    ctx.lineTo(756, 167);
    ctx.lineTo(780, 203);
    ctx.lineTo(756, 239);
    ctx.lineTo(324, 239);
    ctx.closePath();
    ctx.strokeStyle = "rgba(255,231,170,.72)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `400 52px ${FONT_DO_HYEON}`;
    ctx.textAlign = "center";
    ctx.letterSpacing = "1px";
    ctx.fillText(text, 540, 220);
    ctx.letterSpacing = "0px";
    for (const x of [304, 776]) {
      ctx.save();
      ctx.translate(x, 203);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = "#F2B830";
      ctx.fillRect(-6, -6, 12, 12);
      ctx.restore();
    }
    ctx.restore();
  }
  function drawCloudFlourish(ctx, x, y, flip = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    ctx.strokeStyle = "#D4A644";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.bezierCurveTo(38, -20, 60, -16, 78, 4);
    ctx.bezierCurveTo(91, 21, 119, 18, 140, -1);
    ctx.bezierCurveTo(124, 25, 99, 36, 76, 21);
    ctx.bezierCurveTo(54, 7, 30, 7, 0, 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(31, -12);
    ctx.bezierCurveTo(43, -38, 69, -40, 82, -19);
    ctx.bezierCurveTo(92, -5, 80, 5, 67, -2);
    ctx.bezierCurveTo(59, -7, 62, -18, 72, -19);
    ctx.stroke();
    ctx.restore();
  }
  function drawScoreLeaves(ctx, centerX, y) {
    ctx.save();
    ctx.strokeStyle = "#C89B32";
    ctx.fillStyle = "#E4B746";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(centerX, y + 16);
      ctx.quadraticCurveTo(centerX + side * 36, y - 2, centerX + side * 78, y + 2);
      ctx.stroke();
      for (let index = 0; index < 4; index++) {
        const leafX = centerX + side * (22 + index * 14), leafY = y + 11 - index * 3;
        ctx.beginPath();
        ctx.ellipse(leafX, leafY, 11, 5, side * -0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }
  function drawZodiacPortrait(ctx, image, emoji) {
    const centerX = 540, centerY = 1465, radius = 238;
    const halo = ctx.createRadialGradient(centerX, centerY, 50, centerX, centerY, 270);
    halo.addColorStop(0, "rgba(255,218,112,.58)");
    halo.addColorStop(0.72, "rgba(255,218,112,.36)");
    halo.addColorStop(1, "rgba(255,218,112,0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 270, 0, Math.PI * 2);
    ctx.fill();
    if (!image) {
      ctx.fillStyle = "#332e28";
      ctx.font = `700 300px ${FONT_STACK}`;
      ctx.textAlign = "center";
      ctx.fillText(emoji || "\u262F", centerX, centerY + 100);
      return;
    }
    ctx.save();
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fillStyle = "#5268B8";
    ctx.shadowColor = "rgba(54,43,25,.25)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 10;
    ctx.fill();
    ctx.restore();
    const width = image.naturalWidth || image.width, height = image.naturalHeight || image.height;
    let visibleBottom = height;
    try {
      const probe = document.createElement("canvas");
      probe.width = width;
      probe.height = height;
      const probeCtx = probe.getContext("2d", { willReadFrequently: true });
      probeCtx.drawImage(image, 0, 0);
      const pixels = probeCtx.getImageData(0, 0, width, height).data;
      visibleBottom = 0;
      for (let y = height - 1; y >= 0 && !visibleBottom; y--) {
        const row = y * width * 4;
        for (let x = 0; x < width; x++) if (pixels[row + x * 4 + 3] > 16) {
          visibleBottom = y + 1;
          break;
        }
      }
    } catch {
      visibleBottom = height;
    }
    const sourceHeight = Math.max(1, Math.min(height, visibleBottom || height));
    const destinationHeight = radius * 2 * sourceHeight / width;
    ctx.save();
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(image, 0, 0, width, sourceHeight, centerX - radius, centerY - destinationHeight / 2, radius * 2, destinationHeight);
    ctx.restore();
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "#D4AF37";
    ctx.lineWidth = 6;
    ctx.stroke();
  }
  async function drawCard(ctx, type, data, labels) {
    const accent = type === "compatibility" ? "#a64d5a" : "#365b48";
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    if (type === "zodiac") drawZodiacRibbon(ctx, labels.badge);
    else {
      ctx.fillStyle = accent;
      ctx.font = `700 48px ${FONT_STACK}`;
      roundedRect(ctx, 300, 145, 480, 96, 48);
      ctx.fillStyle = "#fffaf2";
      ctx.fill();
      ctx.fillStyle = accent;
      ctx.fillText(labels.badge, 540, 207);
    }
    if (type === "compatibility") {
      ctx.fillStyle = "#332e28";
      ctx.font = `700 88px ${FONT_STACK}`;
      ctx.textAlign = "center";
      ctx.fillText(data.firstName || "", 300, 405);
      ctx.fillStyle = "#E53935";
      ctx.font = `700 78px ${FONT_STACK}`;
      ctx.fillText("\u2665", 540, 405);
      ctx.fillStyle = "#332e28";
      ctx.font = `700 88px ${FONT_STACK}`;
      ctx.fillText(data.secondName || "", 780, 405);
      ctx.fillStyle = accent;
      ctx.font = `700 72px ${FONT_STACK}`;
      ctx.fillText(`${labels.score} ${data.score}${labels.points}`, 540, 555);
    } else if (type === "today") {
      ctx.fillStyle = "#332e28";
      ctx.font = `700 66px ${FONT_STACK}`;
      wrapText(ctx, data.title, 540, 360, 900, 80, 2);
      ctx.fillStyle = "#655d53";
      ctx.font = `600 34px ${FONT_STACK}`;
      wrapText(ctx, data.subtitle, 540, 445, 900, 48, 2);
      roundedRect(ctx, 65, 555, 950, 600, 42);
      ctx.fillStyle = "rgba(255,250,242,.92)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(280, 855, 158, 0, Math.PI * 2);
      ctx.strokeStyle = "#e4ddcf";
      ctx.lineWidth = 26;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(280, 855, 158, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (Number(data.score) / 100));
      ctx.strokeStyle = accent;
      ctx.lineWidth = 26;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.lineCap = "butt";
      ctx.fillStyle = "#332e28";
      ctx.font = `800 112px ${FONT_STACK}`;
      ctx.fillText(String(data.score), 280, 865);
      ctx.fillStyle = accent;
      ctx.font = `600 28px ${FONT_STACK}`;
      ctx.fillText(labels.todayEnergy, 280, 920);
      ctx.textAlign = "left";
      ctx.fillStyle = accent;
      ctx.font = `700 40px ${FONT_STACK}`;
      wrapText(ctx, data.headline, 500, 675, 465, 53, 3);
      ctx.fillStyle = "#554e45";
      ctx.font = `500 30px ${FONT_STACK}`;
      wrapText(ctx, data.body, 500, 835, 465, 44, 6);
      ctx.textAlign = "center";
      (data.categories || []).slice(0, 2).forEach((item, index) => {
        const x = index === 0 ? 80 : 555;
        roundedRect(ctx, x, 1230, 445, 350, 36);
        ctx.fillStyle = "rgba(255,250,242,.94)";
        ctx.fill();
        ctx.strokeStyle = "#d8c8ac";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = accent;
        ctx.font = `700 40px ${FONT_STACK}`;
        wrapText(ctx, item.title, x + 222, 1370, 390, 54, 2);
        ctx.fillStyle = "#332e28";
        ctx.font = `700 68px ${FONT_STACK}`;
        ctx.fillText(`${item.score}${labels.points}`, x + 222, 1490);
      });
    } else if (type === "zodiac") {
      ctx.fillStyle = "#1E140E";
      ctx.font = `400 132px ${FONT_DO_HYEON}`;
      ctx.textAlign = "center";
      ctx.fillText(data.title, 540, 390);
      ctx.fillStyle = "#0F4C3A";
      ctx.font = `400 96px ${FONT_DO_HYEON}`;
      drawCloudFlourish(ctx, 150, 510, 1);
      drawCloudFlourish(ctx, 930, 510, -1);
      ctx.fillText(data.subtitle || "", 540, 510);
      roundedRect(ctx, 68, 585, 944, 430, 40);
      ctx.save();
      ctx.shadowColor = "rgba(54,43,25,.14)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 5;
      ctx.fillStyle = "rgba(255,250,240,.92)";
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 3;
      ctx.stroke();
      const centerX = 262, centerY = 800, radius = 142, score = Math.max(0, Math.min(100, Number(data.score) || 0));
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "#F2B830";
      ctx.lineWidth = 28;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * score / 100);
      ctx.strokeStyle = "#0F4C3A";
      ctx.lineWidth = 28;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.lineCap = "butt";
      const scoreText = String(score), unitText = labels.points || "\uC810";
      ctx.font = `900 118px ${FONT_SERIF}`;
      const numberWidth = ctx.measureText(scoreText).width;
      ctx.font = `400 52px ${FONT_DO_HYEON}`;
      const unitWidth = ctx.measureText(unitText).width;
      const scoreLeft = centerX - (numberWidth + unitWidth - 4) / 2;
      ctx.textAlign = "left";
      ctx.fillStyle = "#4A230D";
      ctx.font = `900 118px ${FONT_SERIF}`;
      ctx.fillText(scoreText, scoreLeft, centerY + 40);
      ctx.font = `400 52px ${FONT_DO_HYEON}`;
      ctx.fillText(unitText, scoreLeft + numberWidth - 2, centerY + 38);
      drawScoreLeaves(ctx, centerX, 875);
      ctx.beginPath();
      ctx.moveTo(445, 645);
      ctx.lineTo(445, 955);
      ctx.strokeStyle = "#E0C47E";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.textAlign = "left";
      ctx.fillStyle = "#1A120E";
      ctx.font = `400 42px ${FONT_DO_HYEON}`;
      wrapWords(ctx, data.summary, 485, 690, 490, 55.44);
      ctx.fillStyle = "#2B2118";
      ctx.font = `500 30px ${FONT_SANS}`;
      wrapWords(ctx, data.detail || "", 485, 840, 490, 42.6);
      const keywords = (data.keywords || []).slice(0, 3);
      const pillWidth = (944 - 56) / 3, pillHeight = 84, pillGap = 28, pillStartX = 68;
      keywords.forEach((keyword, index) => {
        const x = pillStartX + index * (pillWidth + pillGap), y = 1065;
        roundedRect(ctx, x, y, pillWidth, pillHeight, 38);
        const gradient = ctx.createLinearGradient(x, y, x + pillWidth, y + pillHeight);
        gradient.addColorStop(0, "#FDE7B2");
        gradient.addColorStop(1, "#F5CB70");
        ctx.save();
        ctx.shadowColor = "rgba(88,57,20,.16)";
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 4;
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.restore();
        ctx.strokeStyle = "#C89B2B";
        ctx.lineWidth = 2;
        ctx.stroke();
        const text = String(keyword).startsWith("#") ? String(keyword) : `#${keyword}`;
        ctx.fillStyle = "#1E140E";
        ctx.font = `700 36px ${FONT_SANS}`;
        ctx.textAlign = "center";
        ctx.fillText(text, x + pillWidth / 2, y + 55);
      });
      const image = await loadZodiacImage(data);
      drawZodiacPortrait(ctx, image, data.emoji);
    }
    if (type === "compatibility") {
      ctx.fillStyle = "#554e45";
      ctx.font = `600 46px ${FONT_STACK}`;
      wrapText(ctx, data.summary, 540, 690, 900, 62, 2);
      ctx.strokeStyle = "#927c68";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(420, 1225);
      ctx.lineTo(660, 1225);
      ctx.stroke();
      ctx.fillStyle = "#E53935";
      ctx.font = `700 58px ${FONT_STACK}`;
      ctx.fillText("\u2665", 540, 1244);
      drawElements(ctx, data.firstElements, 275, 1230, 150);
      drawElements(ctx, data.secondElements, 805, 1230, 150);
    }
    ctx.textAlign = "center";
    ctx.fillStyle = type === "zodiac" ? "#1E140E" : accent;
    ctx.font = type === "zodiac" ? `700 30px ${FONT_SANS}` : `700 34px ${FONT_SANS}`;
    ctx.fillText(labels.watermark, 540, type === "zodiac" ? 1825 : 1840);
  }
  async function createShareCard(type, data, labels) {
    if (type === "zodiac") await ensureZodiacFonts();
    const canvas = document.createElement("canvas");
    canvas.width = CARD_SIZE.width;
    canvas.height = CARD_SIZE.height;
    const ctx = canvas.getContext("2d");
    await drawBackground(ctx, type);
    await drawCard(ctx, type, data, labels);
    return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("PNG creation failed")), "image/png"));
  }
  function mountShareCardActions(container, type, data, labels, onNotice) {
    const cardData = type === "zodiac" ? {
      ...data,
      score: Number(container.querySelector(".today-score b")?.textContent || data.score || 0),
      detail: container.querySelector(".today-overview p")?.textContent || data.detail || "",
      keywords: Array.from(container.querySelectorAll(".dream-keywords .dream-keyword")).slice(0, 3).map((item) => item.textContent.trim())
    } : data;
    const actions = document.createElement("div");
    actions.className = "share-card-actions";
    actions.style.cssText = "display:flex;gap:10px;margin:18px 0 4px";
    const buttonStyle = `flex:1;min-height:46px;border:1px solid #d9d1c2;border-radius:12px;background:#fffefa;color:#365b48;font:600 14px ${FONT_STACK};cursor:pointer`;
    const saveButton = document.createElement("button");
    const shareButton = document.createElement("button");
    saveButton.type = shareButton.type = "button";
    saveButton.textContent = labels.save;
    shareButton.textContent = labels.share;
    saveButton.style.cssText = shareButton.style.cssText = buttonStyle;
    const filename = `fortune-secret-${type}-${data.date || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.png`;
    const notify = (message) => onNotice ? onNotice(message) : window.alert(message);
    const download = (blob) => {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1e3);
    };
    const makeFile = async () => new File([await createShareCard(type, cardData, labels)], filename, { type: "image/png" });
    saveButton.addEventListener("click", async () => {
      try {
        download(await createShareCard(type, cardData, labels));
        notify(labels.saved);
      } catch {
        notify(labels.failed);
      }
    });
    shareButton.addEventListener("click", async () => {
      try {
        const file = await makeFile();
        if (navigator.canShare?.({ files: [file] }) && navigator.share) {
          await navigator.share({ files: [file], title: labels.badge, text: labels.shareText, url: "https://www.ifortuneguide.com" });
          return;
        }
        download(file);
        try {
          await navigator.clipboard.writeText("https://www.ifortuneguide.com");
        } catch {
          const area = document.createElement("textarea");
          area.value = "https://www.ifortuneguide.com";
          area.style.cssText = "position:fixed;opacity:0";
          document.body.append(area);
          area.select();
          document.execCommand("copy");
          area.remove();
        }
        notify(labels.fallback);
      } catch (error) {
        if (error?.name !== "AbortError") notify(labels.failed);
      }
    });
    actions.append(saveButton, shareButton);
    container.append(actions);
    return actions;
  }
  return __toCommonJS(app_exports);
})();
/*! Bundled license information:

manseryeok/dist/index.js:
  (**
   * 만세력(萬歲曆) 계산 라이브러리
   * Korean Saju (Four Pillars) and Manseryeok calculation library
   *
   * @author Yoohyojun
   * @license MIT
   *)
*/
