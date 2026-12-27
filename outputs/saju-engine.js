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
      function assertIntegerInRange(value2, min, max, name) {
        if (typeof value2 !== "number" || !Number.isInteger(value2)) {
          throw new RangeError(`${name}\uC740 \uC815\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${String(value2)}`);
        }
        if (value2 < min || value2 > max) {
          throw new RangeError(`${name}\uC740 ${min}~${max} \uBC94\uC704\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${value2}`);
        }
      }
      function assertFiniteNumber(value2, name) {
        if (typeof value2 !== "number" || !Number.isFinite(value2)) {
          throw new RangeError(`${name}\uC740 \uC720\uD55C\uD55C \uC22B\uC790\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${String(value2)}`);
        }
      }
      function assertBoolean(value2, name) {
        if (typeof value2 !== "boolean") {
          throw new TypeError(`${name}\uC740 boolean \uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4: ${String(value2)}`);
        }
      }
      function assertOptionalBoolean(value2, name) {
        if (value2 !== void 0) {
          assertBoolean(value2, name);
        }
      }
      function assertHeavenlyStem(value2, name = "\uCC9C\uAC04") {
        if (typeof value2 !== "string" || !constants_1.HEAVENLY_STEMS.includes(value2)) {
          throw new RangeError(`${name}\uC740 \uC720\uD6A8\uD55C \uCC9C\uAC04\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4: ${String(value2)}`);
        }
      }
      function assertEarthlyBranch(value2, name = "\uC9C0\uC9C0") {
        if (typeof value2 !== "string" || !constants_1.EARTHLY_BRANCHES.includes(value2)) {
          throw new RangeError(`${name}\uC740 \uC720\uD6A8\uD55C \uC9C0\uC9C0\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${String(value2)}`);
        }
      }
      function assertPillar(value2, name = "\uAE30\uB465") {
        if (value2 === null || typeof value2 !== "object") {
          throw new TypeError(`${name}\uC740 \uAC1D\uCCB4\uC5EC\uC57C \uD569\uB2C8\uB2E4.`);
        }
        const pillar = value2;
        assertHeavenlyStem(pillar.heavenlyStem, `${name}.heavenlyStem`);
        assertEarthlyBranch(pillar.earthlyBranch, `${name}.earthlyBranch`);
      }
      function assertGender(value2, name = "\uC131\uBCC4(gender)") {
        if (value2 !== "male" && value2 !== "female") {
          throw new RangeError(`${name}\uC740 'male' \uB610\uB294 'female' \uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4: ${String(value2)}`);
        }
      }
      function assertDayBoundary(value2, name = "\uC77C \uACBD\uACC4(dayBoundary)") {
        if (value2 !== "midnight" && value2 !== "jasi" && value2 !== "splitJasi") {
          throw new RangeError(`${name}\uB294 'midnight', 'jasi', 'splitJasi' \uC911 \uD558\uB098\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${String(value2)}`);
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
      exports.getTenGod = getTenGod3;
      exports.getBranchTenGod = getBranchTenGod2;
      exports.getTenGodChart = getTenGodChart;
      var constants_1 = require_constants();
      var elements_1 = require_elements();
      var validation_1 = require_validation();
      function getTenGod3(dayMaster, target) {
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
        return getTenGod3(dayMaster, constants_1.BRANCH_MAIN_STEM[branch]);
      }
      function getTenGodChart(pillars) {
        const dayMaster = pillars.day.heavenlyStem;
        return {
          year: {
            stem: getTenGod3(dayMaster, pillars.year.heavenlyStem),
            branch: getBranchTenGod2(dayMaster, pillars.year.earthlyBranch)
          },
          month: {
            stem: getTenGod3(dayMaster, pillars.month.heavenlyStem),
            branch: getBranchTenGod2(dayMaster, pillars.month.earthlyBranch)
          },
          day: {
            stem: "\uC77C\uAC04",
            branch: getBranchTenGod2(dayMaster, pillars.day.earthlyBranch)
          },
          hour: {
            stem: getTenGod3(dayMaster, pillars.hour.heavenlyStem),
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
  function hourPeriodForTime(time2) {
    const [hour, minute] = String(time2 || "00:00").split(":").map(Number), decimal = hour + minute / 60;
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
      const parts2 = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(instant2)).filter((p) => p.type !== "literal").map((p) => [p.type, Number(p.value)]));
      return Math.round((Date.UTC(parts2.year, parts2.month - 1, parts2.day, parts2.hour, parts2.minute) - instant2) / 6e4);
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
    const elements2 = { \uBAA9: 0, \uD654: 0, \uD1A0: 0, \uAE08: 0, \uC218: 0 };
    for (const name of ["year", "month", "day", ...input.timeKnown ? ["hour"] : []]) {
      const pillar = result[name];
      const stem = stemHangul[hanjaStems.indexOf(pillars[name][0])];
      const branch = branchHangul[hanjaBranches.indexOf(pillars[name][1])];
      elements2[ELEMENT_LABELS[(0, import_manseryeok.getHeavenlyStemElement)(stem)]]++;
      elements2[ELEMENT_LABELS[(0, import_manseryeok.getEarthlyBranchElement)(branch)]]++;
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
    const chartBranches = Object.entries(pillars).filter(([key, value2]) => value2 && (key !== "hour" || input.timeKnown)).map(([key, value2]) => ({ pillar: key, branch: value2[1] }));
    const starTargets = { nobleman: starsMap.nobleman[dayMasterHanja], peach: [.../* @__PURE__ */ new Set([starsMap.peach[pillars.year[1]], starsMap.peach[pillars.day[1]]])], travel: [.../* @__PURE__ */ new Set([starsMap.travel[pillars.year[1]], starsMap.travel[pillars.day[1]]])], canopy: [.../* @__PURE__ */ new Set([starsMap.canopy[pillars.year[1]], starsMap.canopy[pillars.day[1]]])] };
    const stars = Object.entries(starTargets).map(([key, targets]) => {
      const list = Array.isArray(targets) ? targets : [targets];
      const matches3 = chartBranches.filter((item) => list.includes(item.branch));
      return { key, targets: list, has: matches3.length > 0, matches: matches3 };
    });
    const favorableElement = Object.keys(elements2).reduce((best, key) => elements2[key] < elements2[best] ? key : best, Object.keys(elements2)[0]);
    const favorableInfo = { \uBAA9: { color: "\uCD08\uB85D\uC0C9", direction: "\uB3D9\uCABD", number: "3\xB78", tip: "\uC0C8\uB85C\uC6B4 \uBC30\uC6C0\uC744 \uC9E7\uAC8C \uC2DC\uC791\uD558\uACE0 \uACC4\uD68D\uC744 \uD55C \uB2E8\uACC4\uC529 \uD0A4\uC6CC \uBCF4\uC138\uC694." }, \uD654: { color: "\uBE68\uAC15\xB7\uC8FC\uD669", direction: "\uB0A8\uCABD", number: "2\xB77", tip: "\uD587\uBE5B\uACFC \uAC00\uBCBC\uC6B4 \uC6C0\uC9C1\uC784\uC744 \uB354\uD558\uACE0 \uB530\uB73B\uD55C \uB300\uD654\uB97C \uB098\uB220 \uBCF4\uC138\uC694." }, \uD1A0: { color: "\uB178\uB791\xB7\uBCA0\uC774\uC9C0", direction: "\uC911\uC559\xB7\uB0A8\uC11C\uCABD", number: "5\xB710", tip: "\uC0DD\uD65C \uACF5\uAC04\uACFC \uC77C\uC815\uC744 \uC815\uB3C8\uD558\uACE0 \uAFB8\uC900\uD55C \uB8E8\uD2F4\uC744 \uB9CC\uB4E4\uC5B4 \uBCF4\uC138\uC694." }, \uAE08: { color: "\uD770\uC0C9\xB7\uD68C\uC0C9", direction: "\uC11C\uCABD", number: "4\xB79", tip: "\uBB3C\uAC74\uACFC \uD560 \uC77C\uC744 \uC815\uB9AC\uD574 \uC6B0\uC120\uC21C\uC704\uB97C \uAC04\uACB0\uD558\uAC8C \uC138\uC6CC \uBCF4\uC138\uC694." }, \uC218: { color: "\uAC80\uC815\xB7\uB0A8\uC0C9", direction: "\uBD81\uCABD", number: "1\xB76", tip: "\uC7A0\uAE50 \uBA48\uCDB0 \uC0DD\uAC01\uC744 \uAE30\uB85D\uD558\uACE0 \uD734\uC2DD\uACFC \uC218\uBD84\uC744 \uCC59\uACA8 \uBCF4\uC138\uC694." } }[favorableElement];
    return { pillars, elements: elements2, dayMaster: { hanja: dayMasterHanja, hangul: dayMaster }, lunarSolar, tenGods, gyeokguk, luckPillars, yearly, samjae, stars, favorableElement, favorableInfo, timeCorrection, currentYear, branchInteractions, age };
  }
  function compareSaju(firstInput, secondInput) {
    const first = calculateSaju(firstInput);
    const second = calculateSaju(secondInput);
    const elementOf = (hanja) => (0, import_manseryeok.getHeavenlyStemElement)(stemHangul[hanjaStems.indexOf(hanja)]);
    const a = elementOf(first.dayMaster.hanja);
    const b = elementOf(second.dayMaster.hanja);
    const generates = { \uBAA9: "\uD654", \uD654: "\uD1A0", \uD1A0: "\uAE08", \uAE08: "\uC218", \uC218: "\uBAA9" };
    const controls2 = { \uBAA9: "\uD1A0", \uD1A0: "\uC218", \uC218: "\uD654", \uD654: "\uAE08", \uAE08: "\uBAA9" };
    let relation2;
    if (a === b) relation2 = "\uAC19\uC740 \uC624\uD589";
    else if (generates[a] === b) relation2 = "\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC758 \uC77C\uAC04\uC774 \uC0C1\uB300\uBC29\uC758 \uC77C\uAC04\uC744 \uC0DD\uD568";
    else if (generates[b] === a) relation2 = "\uC0C1\uB300\uBC29\uC758 \uC77C\uAC04\uC774 \uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC758 \uC77C\uAC04\uC744 \uC0DD\uD568";
    else if (controls2[a] === b) relation2 = "\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC758 \uC77C\uAC04\uC774 \uC0C1\uB300\uBC29\uC758 \uC77C\uAC04\uC744 \uADF9\uD568";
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
      corePersonality: `${dayStem} \uC77C\uAC04\uC740 ${stem.nature} ${stem.strength} ${stem.care} \uC77C\uC8FC ${pillars.day}\uC5D0\uC11C ${branchText}`,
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
  function sumSeed(value2) {
    return [...String(value2)].reduce((sum, char) => sum + char.codePointAt(0), 0);
  }
  function clamp(value2) {
    return Math.max(55, Math.min(97, value2));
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
    const values2 = Object.values(userChart.elements);
    const spread = Math.max(...values2) - Math.min(...values2);
    const base = clamp(69 + { same: 8, fromSupports: 12, toSupports: 7, fromControls: -3, toControls: 3 }[relation2] + Math.max(-5, 4 - spread) + sumSeed(date.iso + userChart.pillars.day) % 9);
    const metal = userChart.elements.\uAE08 || 0, water = userChart.elements.\uC218 || 0, wood = userChart.elements.\uBAA9 || 0;
    const scores = {
      money: clamp(base + (metal >= 2 ? 5 : metal === 0 ? -5 : 1) + (dayBranchElement === "\uAE08" ? 3 : 0)),
      people: clamp(base + { same: 4, fromSupports: 4, toSupports: 3, fromControls: -3, toControls: 1 }[relation2]),
      work: clamp(base + (wood >= 2 ? 4 : wood === 0 ? -2 : 1) + (dayStemElement === "\uBAA9" || dayStemElement === "\uD654" ? 3 : 0)),
      health: clamp(base + (water === 0 ? -5 : water >= 2 ? 3 : 0) + (userChart.pillars.hour ? 2 : 0))
    };
    const lowest = Object.entries(userChart.elements).filter(([, n]) => n === Math.min(...values2)).map(([element]) => element);
    const colorElement = lowest.includes(dayStemElement) ? dayStemElement : lowest[0] || dayStemElement;
    const number2 = sumSeed(date.iso + dayPillar + userChart.dayMaster.hanja) % 9 + 1;
    const activity = WEEK_ACTIVITY[sumSeed(dayPillar + userChart.pillars.month) % WEEK_ACTIVITY.length];
    const timeWindow = TIME_WINDOWS[sumSeed(date.iso + userChart.pillars.year) % TIME_WINDOWS.length];
    const summary = { same: "\uC775\uC219\uD55C \uB9AC\uB4EC\uC744 \uC0B4\uB9AC\uBA74 \uC131\uACFC\uAC00 \uB098\uB294 \uD558\uB8E8\uC608\uC694.", fromSupports: "\uB3C4\uC6C0\uC744 \uC8FC\uACE0\uBC1B\uC73C\uBA70 \uAE30\uD68C\uB97C \uB113\uD788\uAE30 \uC88B\uC740 \uD558\uB8E8\uC608\uC694.", toSupports: "\uBA3C\uC800 \uC6C0\uC9C1\uC77C\uC218\uB85D \uD750\uB984\uC774 \uC0B4\uC544\uB098\uB294 \uD558\uB8E8\uC608\uC694.", fromControls: "\uC18D\uB3C4\uB97C \uC870\uC808\uD558\uACE0 \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uD558\uBA74 \uD3B8\uC548\uD55C \uD558\uB8E8\uC608\uC694.", toControls: "\uAE30\uC900\uC744 \uBD84\uBA85\uD788 \uC138\uC6B0\uBA74 \uBCC0\uD654\uB97C \uC798 \uD65C\uC6A9\uD560 \uC218 \uC788\uB294 \uD558\uB8E8\uC608\uC694." }[relation2];
    const overview = `\uC624\uB298\uC758 \uC77C\uC9C4\uC740 ${dayPillar}(${dayStemElement}\xB7${dayBranchElement})\uC774\uACE0, ${relationText(relation2)} \uC624\uC804\uC5D0\uB294 \uC911\uC694\uD55C \uC77C\uC744 \uC815\uB9AC\uD558\uACE0 \uC624\uD6C4\uC5D0\uB294 \uC8FC\uBCC0\uACFC \uC870\uC728\uD558\uBA74 \uBB34\uB9AC\uAC00 \uC801\uACA0\uC2B5\uB2C8\uB2E4. ${userChart.pillars.hour ? "\uC2DC\uC8FC\uAE4C\uC9C0 \uBC18\uC601\uD55C \uC5EC\uB35F \uAE00\uC790 \uAE30\uC900\uC73C\uB85C" : "\uD0DC\uC5B4\uB09C \uC2DC\uAC04\uC744 \uBAA8\uB974\uB294 \uACBD\uC6B0\uB77C \uC5EC\uC12F \uAE00\uC790 \uAE30\uC900\uC73C\uB85C"} \uC624\uB298\uC758 \uD750\uB984\uC744 \uC0B4\uD3B4\uBCF8 \uCC38\uACE0 \uC6B4\uC138\uC785\uB2C8\uB2E4.`;
    const finance = `\uAE08\uC804 \uD750\uB984\uC740 ${metal === 0 ? "\uCDA9\uB3D9\uAD6C\uB9E4\uBCF4\uB2E4 \uD544\uC694\uD55C \uC9C0\uCD9C\uC744 \uBA3C\uC800 \uAC00\uB824\uB0B4\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4." : metal >= 2 ? "\uAC00\uACA9\uACFC \uC870\uAC74\uC744 \uBE44\uAD50\uD558\uBA74 \uC54C\uB730\uD55C \uC120\uD0DD\uC744 \uD558\uAE30 \uC88B\uC2B5\uB2C8\uB2E4." : "\uC791\uC740 \uC9C0\uCD9C\uC744 \uAE30\uB85D\uD558\uBA74 \uC608\uC0B0\uC744 \uC9C0\uD0A4\uAE30 \uC218\uC6D4\uD569\uB2C8\uB2E4."} \uD070 \uACB0\uC81C\uB098 \uC57D\uC18D\uC740 \uD55C \uBC88 \uB354 \uD655\uC778\uD574 \uBCF4\uC138\uC694.`;
    const people = `\uC624\uB298\uC740 ${relation2 === "fromSupports" ? "\uBA3C\uC800 \uAC74\uB128 \uCE5C\uC808\uC774 \uC88B\uC740 \uB300\uD654\uB85C \uC774\uC5B4\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4." : relation2 === "fromControls" ? "\uC0C1\uB300\uC758 \uB9D0\uC5D0 \uBC14\uB85C \uBC18\uC751\uD558\uAE30\uBCF4\uB2E4 \uC758\uB3C4\uB97C \uD655\uC778\uD558\uBA74 \uC624\uD574\uB97C \uC904\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4." : "\uAC00\uBCBC\uC6B4 \uC548\uBD80\uC640 \uACBD\uCCAD\uC774 \uAD00\uACC4\uB97C \uD3B8\uC548\uD558\uAC8C \uB9CC\uB4ED\uB2C8\uB2E4."} \uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uACFC\uB294 \uC6D0\uD558\uB294 \uBC14\uB97C \uC194\uC9C1\uD558\uACE0 \uBD80\uB4DC\uB7FD\uAC8C \uB098\uB220 \uBCF4\uC138\uC694.`;
    const work = `${wood === 0 ? "\uC0C8 \uC77C\uC744 \uB298\uB9AC\uAE30\uBCF4\uB2E4 \uC9C4\uD589 \uC911\uC778 \uACFC\uC81C\uB97C \uB9C8\uBB34\uB9AC\uD558\uB294 \uB370 \uC9D1\uC911\uD574 \uBCF4\uC138\uC694." : wood >= 2 ? "\uC544\uC774\uB514\uC5B4\uB97C \uC81C\uC548\uD558\uAC70\uB098 \uC0C8\uB85C\uC6B4 \uBC29\uBC95\uC744 \uC2DC\uB3C4\uD558\uAE30 \uC88B\uC2B5\uB2C8\uB2E4." : "\uC6B0\uC120\uC21C\uC704\uB97C \uD55C\uB450 \uAC00\uC9C0\uB85C \uC881\uD788\uBA74 \uC9D1\uC911\uB825\uC774 \uC0B4\uC544\uB0A9\uB2C8\uB2E4."} \uC81C\uCD9C\xB7\uACF5\uC720 \uC804\uC5D0\uB294 \uC138\uBD80 \uB0B4\uC6A9\uC744 \uD55C \uBC88 \uB354 \uC810\uAC80\uD558\uBA74 \uC88B\uC2B5\uB2C8\uB2E4.`;
    const health = `\uCEE8\uB514\uC158\uC740 ${water === 0 ? "\uC218\uBD84\uACFC \uD734\uC2DD \uC2DC\uAC04\uC744 \uC758\uC2DD\uC801\uC73C\uB85C \uCC59\uAE38\uC218\uB85D \uC548\uC815\uB418\uAE30 \uC27D\uC2B5\uB2C8\uB2E4." : userChart.pillars.hour ? "\uD65C\uB3D9\uACFC \uD734\uC2DD\uC758 \uAC04\uACA9\uC744 \uC801\uC808\uD788 \uB450\uBA74 \uBB34\uB9AC \uC5C6\uC774 \uB9AC\uB4EC\uC744 \uC774\uC5B4\uAC08 \uC218 \uC788\uC2B5\uB2C8\uB2E4." : "\uC2DC\uAC04 \uC815\uBCF4 \uC5C6\uC774 \uBCF8 \uD750\uB984\uC774\uB2C8 \uBAB8\uC758 \uC2E0\uD638\uB97C \uC0B4\uD53C\uBA70 \uC77C\uC815\uC744 \uC5EC\uC720 \uC788\uAC8C \uC7A1\uC544 \uBCF4\uC138\uC694."} \uAC00\uBCBC\uC6B4 \uC2A4\uD2B8\uB808\uCE6D\uC774\uB098 \uC0B0\uCC45\uC73C\uB85C \uAE34\uC7A5\uC744 \uD480\uC5B4 \uBCF4\uC138\uC694.`;
    const advice2 = `\uC624\uB298\uC758 \uC77C\uC9C4 ${dayPillar}${koreanParticle(dayPillar, "\uACFC", "\uC640")} \uC77C\uAC04 ${userChart.dayMaster.hanja}\uC758 \uAD00\uACC4\uB97C \uCC38\uACE0\uD574, \uD55C \uBC88\uC5D0 \uC5EC\uB7EC \uC77C\uC744 \uBC8C\uC774\uAE30\uBCF4\uB2E4 \uAC00\uC7A5 \uC911\uC694\uD55C \uD55C \uAC00\uC9C0\uB97C \uBA3C\uC800 \uB05D\uB0B4 \uBCF4\uC138\uC694. ${activity}`;
    return { date, dayPillar, dayStemElement, dayBranchElement, userElement, relation: relation2, score: base, summary, overview, categories: [{ key: "money", title: "\uC7AC\uBB3C\xB7\uAE08\uC804\uC6B4", score: scores.money, text: finance }, { key: "people", title: "\uB300\uC778\xB7\uC5F0\uC560\uC6B4", score: scores.people, text: people }, { key: "work", title: "\uC9C1\uC7A5\xB7\uD559\uC5C5\uC6B4", score: scores.work, text: work }, { key: "health", title: "\uAC74\uAC15\xB7\uCEE8\uB514\uC158", score: scores.health, text: health }], lucky: [{ label: "\uD589\uC6B4\uC758 \uC0C9", value: COLORS[colorElement] }, { label: "\uD589\uC6B4\uC758 \uC18C\uD488", value: LUCKY_OBJECTS[colorElement] }, { label: "\uD589\uC6B4\uC758 \uC22B\uC790", value: String(number2) }, { label: "\uCD94\uCC9C \uC2DC\uAC04\uB300", value: timeWindow }], activity, advice: advice2, badge };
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
  function traditionalHourForTime(time2) {
    if (!time2 || time2 === "\uC2DC\uAC04 \uBAA8\uB984") return null;
    const hour = Number(time2.slice(0, 2)), minute = Number(time2.slice(3, 5));
    const decimal = hour + minute / 60;
    return decimal >= 23.5 || decimal < 1.5 ? TWELVE_HOURS[0] : TWELVE_HOURS.find((item) => decimal >= item.start && decimal < item.end) || TWELVE_HOURS[0];
  }
  function traditionalTimeLabel(time2, periodId) {
    if (!time2 || time2 === "\uC2DC\uAC04 \uBAA8\uB984") {
      const savedPeriod = getTraditionalHour(periodId);
      return savedPeriod ? `${savedPeriod.name} (${savedPeriod.range})` : "\uC2DC\uAC04 \uBAA8\uB984";
    }
    const period = getTraditionalHour(periodId) || traditionalHourForTime(time2);
    return period ? `${period.name} (${period.range})` : time2;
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
    const people = { first: String(firstInput.name || "").trim() || "\uCCAB \uBC88\uC9F8 \uC0AC\uB78C", second: String(secondInput.name || "").trim() || "\uC0C1\uB300\uBC29" };
    const summary = relation2 === "same" ? "\uB450 \uC0AC\uB78C\uC774 \uACF5\uC720\uD558\uB294 \uAE30\uC900\uACFC \uAD00\uC2EC\uC0AC\uB97C \uBC14\uD0D5\uC73C\uB85C \uD3B8\uC548\uD55C \uACF5\uAC10\uB300\uB97C \uB9CC\uB4E4 \uC218 \uC788\uC5B4\uC694." : relation2 === "firstSupports" ? `${people.first}\uC758 \uAE30\uC6B4\uC774 ${people.second}\uC5D0\uAC8C \uD798\uC744 \uBD81\uB3CB\uC6CC \uD568\uAED8 \uC131\uC7A5\uD558\uAE30 \uC88B\uC740 \uC870\uD569\uC774\uC5D0\uC694.` : relation2 === "secondSupports" ? `${people.second}\uC758 \uAE30\uC6B4\uC774 ${people.first}\uC5D0\uAC8C \uD798\uC744 \uBCF4\uD0DC\uB294 \uC870\uD569\uC774\uC5D0\uC694.` : relation2 === "firstControls" ? `${people.first} \uCABD\uC5D0\uC11C \uBC29\uD5A5\uC744 \uBE60\uB974\uAC8C \uC81C\uC548\uD560 \uC218 \uC788\uC5B4, ${people.second}\uC758 \uC758\uACAC\uC744 \uD655\uC778\uD558\uBA74 \uC870\uD654\uAC00 \uC88B\uC544\uC838\uC694.` : `${people.second} \uCABD\uC5D0\uC11C \uBC29\uD5A5\uC744 \uC8FC\uB3C4\uD558\uAE30 \uC26C\uC6CC, \uC11C\uB85C\uC758 \uC120\uD0DD\uAD8C\uC744 \uC874\uC911\uD558\uB294 \uAC83\uC774 \uC911\uC694\uD574\uC694.`;
    const complement = mutual ? `\uC11C\uB85C\uC5D0\uAC8C 1\uAC1C \uC774\uD558\uB85C \uC801\uAC8C \uB098\uD0C0\uB09C \uC624\uD589 \uC911 ${[.../* @__PURE__ */ new Set([...firstFills, ...secondFills])].join("\xB7")} \uAE30\uC6B4\uC774 \uC0C1\uB300 \uBA85\uC2DD\uC5D0\uB294 \uB354 \uB9CE\uC774 \uC788\uC5B4 \uBCF4\uC644\uC810\uC774 \uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC624\uD589 \uBD84\uD3EC\uB294 \uCC38\uACE0 \uC790\uB8CC\uB85C \uBCF4\uACE0, \uC2E4\uC81C \uC0DD\uD65C\uC5D0\uC11C \uC11C\uB85C\uC758 \uAC15\uC810\uC744 \uB098\uB204\uC5B4 \uC4F0\uB294 \uAC83\uC774 \uC911\uC694\uD569\uB2C8\uB2E4.` : `\uD55C\uCABD\uC758 \uC801\uC740 \uC624\uD589\uC744 \uC0C1\uB300\uAC00 \uB354 \uB9CE\uC774 \uAC00\uC9C4 \uB69C\uB837\uD55C \uBCF4\uC644 \uAD00\uACC4\uB294 \uB9CE\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB300\uC2E0 \uAC01\uC790 \uAC15\uD55C ${ELEMENTS.filter((e) => chart.first.elements[e] >= 2 && chart.second.elements[e] >= 2).join("\xB7") || "\uAE30\uC6B4"}\uC744 \uD568\uAED8 \uD65C\uC6A9\uD558\uACE0, \uBD80\uC871\uD55C \uBD80\uBD84\uC740 \uC5ED\uD560\uC744 \uB098\uB204\uC5B4 \uBCF4\uC644\uD560 \uC218 \uC788\uC5B4\uC694.`;
    const firstBranch = chart.first.pillars.day[1], secondBranch = chart.second.pillars.day[1];
    const communication = relation2 === "same" ? "\uBE44\uC2B7\uD55C \uAE30\uC900\uC774 \uACF5\uAC10\uB300\uB97C \uB9CC\uB4E4\uC9C0\uB9CC, \uC11C\uB85C \uAC19\uC740 \uC0DD\uAC01\uC77C \uAC83\uC774\uB77C \uB118\uACA8\uC9DA\uC9C0 \uC54A\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4. \uAD81\uAE08\uD55C \uC810\uC740 \uC9C1\uC811 \uD655\uC778\uD558\uBA74 \uBD88\uD544\uC694\uD55C \uC624\uD574\uB97C \uC904\uC77C \uC218 \uC788\uC5B4\uC694." : relation2.includes("Supports") ? "\uD55C \uC0AC\uB78C\uC774 \uAC74\uB128 \uACA9\uB824\uAC00 \uC0C1\uB300\uC758 \uC790\uC2E0\uAC10\uC73C\uB85C \uC774\uC5B4\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uB3C4\uC6C0\uC744 \uC8FC\uACE0\uBC1B\uB294 \uBC29\uC2DD\uB3C4 \uD568\uAED8 \uB9DE\uCDB0 \uBCF4\uC138\uC694." : "\uACB0\uC815 \uC18D\uB3C4\uB098 \uC8FC\uB3C4\uAD8C\uC5D0\uC11C \uCC28\uC774\uAC00 \uB0A0 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC911\uC694\uD55C \uC774\uC57C\uAE30\uB294 \uBC88\uAC08\uC544 \uB9D0\uD558\uACE0, \uD569\uC758\uD55C \uB0B4\uC6A9\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uBCF4\uC138\uC694.";
    const affection = `\uCCAB \uBC88\uC9F8 \uC0AC\uB78C\uC758 \uC77C\uC8FC ${chart.first.pillars.day}\uC5D0\uC11C\uB294 ${DAY_BRANCH[firstBranch]} \uC0C1\uB300\uBC29\uC758 \uC77C\uC8FC ${chart.second.pillars.day}\uC5D0\uC11C\uB294 ${DAY_BRANCH[secondBranch]}`;
    const cooperation = `\uB450 \uC0AC\uB78C\uC758 \uC624\uD589 \uC911 ${overlap}\uAC1C\uAC00 \uACF5\uD1B5\uC73C\uB85C \uB098\uD0C0\uB098 \uD568\uAED8 \uC775\uC219\uD558\uAC8C \uB2E4\uB8F0 \uC218 \uC788\uB294 \uC601\uC5ED\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC77C\uC744 \uB098\uB20C \uB54C\uB294 \uAC01\uC790\uC758 \uAC15\uD55C \uC624\uD589\uC744 \uAE30\uC900\uC73C\uB85C \uC5ED\uD560\uC744 \uC815\uD558\uACE0, \uC57D\uD55C \uBD80\uBD84\uC740 \uCCB4\uD06C\uB9AC\uC2A4\uD2B8\uB098 \uC77C\uC815 \uACF5\uC720\uB85C \uBCF4\uC644\uD574 \uBCF4\uC138\uC694.`;
    const advice2 = relation2.includes("Controls") ? "\uC758\uACAC\uC774 \uBD80\uB52A\uD788\uBA74 \uBC14\uB85C \uACB0\uB860\uC744 \uB0B4\uAE30\uBCF4\uB2E4 \uAC01\uC790 \uC6D0\uD558\uB294 \uACB0\uACFC\uC640 \uC591\uBCF4 \uAC00\uB2A5\uD55C \uC870\uAC74\uC744 \uBA3C\uC800 \uB9D0\uD574 \uBCF4\uC138\uC694. \uACB0\uC815\uAD8C\uC744 \uD55C\uCABD\uC5D0\uB9CC \uB450\uC9C0 \uC54A\uACE0 \uBC88\uAC08\uC544 \uB9E1\uC73C\uBA74 \uBD80\uB2F4\uC774 \uC904\uC5B4\uB4ED\uB2C8\uB2E4." : "\uB9C8\uC74C\uC774 \uB2E4\uB97C \uB54C \uC0C1\uB300\uC758 \uC758\uB3C4\uB97C \uCD94\uCE21\uD558\uAE30\uBCF4\uB2E4 \uAD6C\uCCB4\uC801\uC73C\uB85C \uD655\uC778\uD574 \uBCF4\uC138\uC694. \uC815\uAE30\uC801\uC73C\uB85C \uC77C\uC815\uACFC \uAE30\uB300\uB97C \uB9DE\uCD94\uB294 \uC9E7\uC740 \uB300\uD654\uAC00 \uC791\uC740 \uC624\uD574\uB97C \uC904\uC5EC \uC90D\uB2C8\uB2E4.";
    const complementPairs = [...firstFills.map((element) => ({ giver: "first", receiver: "second", element })), ...secondFills.map((element) => ({ giver: "second", receiver: "first", element }))];
    return { ...chart, relationKey: relation2, score, summary, complement, complementPairs, sharedElements: ELEMENTS.filter((element) => chart.first.elements[element] > 0 && chart.second.elements[element] > 0), firstDayPillar: chart.first.pillars.day, secondDayPillar: chart.second.pillars.day, people, cards: [{ key: "communication", title: "\uC131\uACA9\xB7\uC18C\uD1B5", text: communication }, { key: "affection", title: "\uC5F0\uC560\xB7\uC560\uC815", text: affection }, { key: "cooperation", title: "\uD604\uC2E4\xB7\uD611\uC5C5", text: cooperation }], advice: advice2 };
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
    let elements2 = { \uBAA9: 1, \uD654: 1, \uD1A0: 1, \uAE08: 1, \uC218: 1 }, dayMaster = null, hasChart = false;
    if (profile?.birthISO && /^\d{4}-\d{2}-\d{2}$/.test(profile.birthISO)) {
      try {
        const timeKnown = Boolean(profile.time && profile.time !== "\uC2DC\uAC04 \uBAA8\uB984");
        const chart = calculateSaju({ birthISO: profile.birthISO, time: timeKnown ? profile.time : "00:00", timeKnown, calendar: profile.calendar || "\uC591\uB825", gender: profile.gender, birthPlace: profile.birthPlace || "seoul" });
        elements2 = chart.elements;
        dayMaster = chart.dayMaster;
        hasChart = true;
      } catch {
      }
    }
    const sums = ELEMENTS2.map((element2) => [element2, elements2[element2] || 0]);
    const [element, count] = [...sums].sort((a, b) => b[1] - a[1])[0];
    const seed = hash(`${profile?.birthISO || "guest"}|${JSON.stringify(elements2)}|${key}|${drawIndex}`);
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
  function clamp2(value2, min = 0, max = 100) {
    return Math.max(min, Math.min(max, value2));
  }
  var STEM_NUMBER = { \u7532: 9, \u5DF1: 9, \u4E59: 8, \u5E9A: 8, \u4E19: 7, \u8F9B: 7, \u4E01: 6, \u58EC: 6, \u620A: 5, \u7678: 5 };
  var BRANCH_NUMBER = { \u5B50: 11, \u4E11: 13, \u5BC5: 10, \u536F: 10, \u8FB0: 13, \u5DF3: 9, \u5348: 9, \u672A: 13, \u7533: 12, \u9149: 12, \u620C: 13, \u4EA5: 11 };
  var MONTH_BRANCH_NUMBER = { \u5B50: 9, \u4E11: 8, \u5BC5: 7, \u536F: 6, \u8FB0: 5, \u5DF3: 4, \u5348: 9, \u672A: 8, \u7533: 7, \u9149: 6, \u620C: 5, \u4EA5: 4 };
  var DAY_BRANCH_NUMBER = { \u5B50: 9, \u4E11: 11, \u5BC5: 8, \u536F: 8, \u8FB0: 11, \u5DF3: 7, \u5348: 7, \u672A: 11, \u7533: 10, \u9149: 10, \u620C: 11, \u4EA5: 9 };
  var UPPER_TRIGRAM = { 1: ["\uAC74\uAD18", "\u4E7E", "Qian"], 2: ["\uD0DC\uAD18", "\u514C", "Dui"], 3: ["\uB9AC\uAD18", "\u96E2", "Li"], 4: ["\uC9C4\uAD18", "\u9707", "Zhen"], 5: ["\uC190\uAD18", "\u5DFD", "Xun"], 6: ["\uAC10\uAD18", "\u574E", "Kan"], 7: ["\uAC04\uAD18", "\u826E", "Gen"], 8: ["\uACE4\uAD18", "\u5764", "Kun"] };
  var remainder = (value2, divisor) => value2 % divisor || divisor;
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
    const number2 = upper * 100 + middle * 10 + lower;
    const traditionalName = number2 === 331 ? "\uC591\uC801\uB300\uACE0 \uC218\uB871\uCC9C\uAE08(\u967D\u7FDF\u5927\u8CC8 \u624B\u5F04\u5343\u91D1)" : `${UPPER_TRIGRAM[upper][0]} \xB7 \uC911\uAD18 ${middle} \xB7 \uD558\uAD18 ${lower}`;
    const traditionalNameEn = number2 === 331 ? "Great Merchant of Yangzhai, Handling a Thousand in Gold (\u967D\u7FDF\u5927\u8CC8 \u624B\u5F04\u5343\u91D1)" : `${UPPER_TRIGRAM[upper][2]} trigram \xB7 middle ${middle} \xB7 lower ${lower}`;
    return { number: number2, upper, middle, lower, yearPillar, monthPillar, dayPillar, lunarBirth, lunarMonthDays, age, upperName: UPPER_TRIGRAM[upper], traditionalName, traditionalNameEn };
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
  var import_manseryeok3 = __toESM(require_dist(), 1);
  var ELEMENTS5 = ["\uBAA9", "\uD654", "\uD1A0", "\uAE08", "\uC218"];
  var STEM_HANGUL = { \u7532: "\uAC11", \u4E59: "\uC744", \u4E19: "\uBCD1", \u4E01: "\uC815", \u620A: "\uBB34", \u5DF1: "\uAE30", \u5E9A: "\uACBD", \u8F9B: "\uC2E0", \u58EC: "\uC784", \u7678: "\uACC4" };
  var TEN_GOD_COPY_KEY = { "\uBE44\uACAC": "companion" };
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
  function clamp3(value2) {
    return Math.max(45, Math.min(96, value2));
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
    const yearTenGod = chart && STEM_HANGUL[yearPillar[0]] ? (0, import_manseryeok3.getTenGod)(chart.dayMaster.hangul, STEM_HANGUL[yearPillar[0]]) : null;
    const yearTenGodKey = TEN_GOD_COPY_KEY[yearTenGod] || null;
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
    return { year, yearPillar, yearTenGod, yearTenGodKey, score, overall, summary, keywords: theme.keywords, categories, quarters, points, resolution, element, dayMaster: chart?.dayMaster || null, pillars: chart?.pillars || null, birthISO: chart ? profile.birthISO : null, timeLabel, timePeriodId: chart?.timeCorrection?.periodId || null, hasChart: Boolean(chart) };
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
  function phase(value2) {
    if (Math.abs(value2) < 12) return "\uC804\uD658\uAE30";
    if (value2 >= 78) return "\uACE0\uC810";
    return value2 > 0 ? "\uC0C1\uC2B9\uAE30" : "\uD734\uC2DD\uAE30";
  }
  function advice(key, value2) {
    const messages = {
      physical: { high: "\uBAB8\uC758 \uD65C\uB825\uC774 \uC88B\uC740 \uD3B8\uC774\uC5D0\uC694. \uC0B0\uCC45\uC774\uB098 \uAC00\uBCBC\uC6B4 \uC6B4\uB3D9\uC744 \uD558\uB418 \uD604\uC7AC \uCEE8\uB514\uC158\uC5D0 \uB9DE\uCDB0 \uAC15\uB3C4\uB97C \uC870\uC808\uD574 \uBCF4\uC138\uC694.", rising: "\uBAB8\uC744 \uC6C0\uC9C1\uC774\uAE30 \uC88B\uC740 \uD750\uB984\uC774 \uC810\uCC28 \uC0B4\uC544\uB098\uC694. \uC9E7\uC740 \uC2A4\uD2B8\uB808\uCE6D\uC774\uB098 \uAC00\uBCBC\uC6B4 \uC678\uCD9C\uBD80\uD130 \uC2DC\uC791\uD574 \uBCF4\uC138\uC694.", transition: "\uBAB8\uC758 \uB9AC\uB4EC\uC774 \uBC14\uB00C\uB294 \uAD6C\uAC04\uC774\uC5D0\uC694. \uC6B4\uB3D9 \uAC15\uB3C4\uC640 \uC77C\uC815\uC744 \uD3C9\uC18C\uBCF4\uB2E4 \uC138\uC2EC\uD558\uAC8C \uC870\uC808\uD574 \uBCF4\uC138\uC694.", rest: "\uCCB4\uB825\uC774 \uD3C9\uC18C\uBCF4\uB2E4 \uCC9C\uCC9C\uD788 \uB530\uB77C\uC62C \uC218 \uC788\uC5B4\uC694. \uC26C\uB294 \uC2DC\uAC04\uC744 \uD655\uBCF4\uD558\uACE0 \uBB34\uB9AC\uD55C \uC77C\uC815\uC740 \uC904\uC5EC \uBCF4\uC138\uC694.", low: "\uC5D0\uB108\uC9C0\uB97C \uC544\uB07C\uB294 \uD3B8\uC774 \uC88B\uC740 \uB0A0\uC774\uC5D0\uC694. \uCDA9\uBD84\uD788 \uC26C\uACE0 \uBAB8\uC5D0 \uBD80\uB2F4\uC774 \uB418\uB294 \uD65C\uB3D9\uC740 \uBBF8\uB904\uB3C4 \uAD1C\uCC2E\uC2B5\uB2C8\uB2E4." },
      emotional: { high: "\uAC10\uC815 \uD45C\uD604\uACFC \uAD50\uB958\uAC00 \uD65C\uBC1C\uD574\uC9C0\uAE30 \uC26C\uC6CC\uC694. \uBC18\uAC00\uC6B4 \uC0AC\uB78C\uACFC \uB300\uD654\uB97C \uB098\uB204\uACE0 \uC911\uC694\uD55C \uC774\uC57C\uAE30\uB294 \uCC28\uBD84\uD788 \uC774\uC5B4\uAC00 \uBCF4\uC138\uC694.", rising: "\uB9C8\uC74C\uC774 \uC870\uAE08\uC529 \uAC00\uBCBC\uC6CC\uC9C0\uB294 \uD750\uB984\uC774\uC5D0\uC694. \uD3B8\uC548\uD55C \uB9CC\uB0A8\uC774\uB098 \uC88B\uC544\uD558\uB294 \uCDE8\uBBF8\uB85C \uAE30\uBD84\uC744 \uD658\uAE30\uD574 \uBCF4\uC138\uC694.", transition: "\uAC10\uC815\uC758 \uBCC0\uD654\uAC00 \uD3C9\uC18C\uBCF4\uB2E4 \uD06C\uAC8C \uB290\uAEF4\uC9C8 \uC218 \uC788\uC5B4\uC694. \uBC18\uC751\uD558\uAE30 \uC804\uC5D0 \uC7A0\uAE50 \uC0DD\uAC01\uC744 \uC815\uB9AC\uD558\uBA74 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4.", rest: "\uB9C8\uC74C\uC5D0 \uC5EC\uC720\uAC00 \uD544\uC694\uD55C \uB54C\uC608\uC694. \uD63C\uC790 \uC26C\uAC70\uB098 \uBBFF\uC744 \uB9CC\uD55C \uC0AC\uB78C\uACFC \uC18D\uB9C8\uC74C\uC744 \uB098\uB220 \uBCF4\uC138\uC694.", low: "\uAC10\uC815 \uC18C\uBAA8\uB97C \uC904\uC774\uACE0 \uD3B8\uC548\uD55C \uD658\uACBD\uC744 \uB9CC\uB4E4\uC5B4 \uBCF4\uC138\uC694. \uC911\uC694\uD55C \uAD00\uACC4 \uBB38\uC81C\uB294 \uCEE8\uB514\uC158\uC774 \uB098\uC544\uC9C4 \uB4A4 \uC774\uC57C\uAE30\uD574\uB3C4 \uC88B\uC2B5\uB2C8\uB2E4." },
      intellectual: { high: "\uC9D1\uC911\uACFC \uD310\uB2E8\uC774 \uC798 \uBC1C\uD718\uB420 \uC218 \uC788\uC5B4\uC694. \uACC4\uD68D \uC815\uB9AC\uB098 \uBD84\uC11D\uCC98\uB7FC \uC0DD\uAC01\uC774 \uD544\uC694\uD55C \uC77C\uC744 \uCC98\uB9AC\uD574 \uBCF4\uC138\uC694.", rising: "\uC0DD\uAC01\uC774 \uCC28\uCE30 \uB610\uB837\uD574\uC9C0\uB294 \uD750\uB984\uC774\uC5D0\uC694. \uBBF8\uB904 \uB454 \uACF5\uBD80\uB098 \uBB38\uC11C \uC791\uC5C5\uC744 \uC791\uC740 \uB2E8\uC704\uB85C \uC2DC\uC791\uD574 \uBCF4\uC138\uC694.", transition: "\uC9D1\uC911\uC774 \uD754\uB4E4\uB9B4 \uC218 \uC788\uB294 \uAD6C\uAC04\uC774\uC5D0\uC694. \uACB0\uB860\uC744 \uC11C\uB450\uB974\uAE30\uBCF4\uB2E4 \uB0B4\uC6A9\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uACE0 \uC9E7\uAC8C \uC26C\uC5B4 \uAC00\uC138\uC694.", rest: "\uBCF5\uC7A1\uD55C \uD310\uB2E8\uC740 \uBD80\uB2F4\uC774 \uB420 \uC218 \uC788\uC5B4\uC694. \uB2E8\uC21C\uD55C \uC77C\uBD80\uD130 \uC815\uB9AC\uD558\uACE0 \uC911\uC694\uD55C \uACB0\uC815\uC740 \uC2DC\uAC04\uC744 \uB450\uACE0 \uC0B4\uD3B4\uBCF4\uC138\uC694.", low: "\uC815\uBCF4\uB97C \uB9CE\uC774 \uBC1B\uC544\uB4E4\uC774\uAE30\uBCF4\uB2E4 \uC6B0\uC120\uC21C\uC704\uB97C \uC904\uC5EC \uBCF4\uC138\uC694. \uCDA9\uBD84\uD55C \uD734\uC2DD \uB4A4 \uB2E4\uC2DC \uAC80\uD1A0\uD558\uBA74 \uC2E4\uC218\uAC00 \uC904\uC5B4\uB4ED\uB2C8\uB2E4." }
    };
    const state = Math.abs(value2) < 12 ? "transition" : value2 >= 78 ? "high" : value2 > 0 ? "rising" : value2 <= -60 ? "low" : "rest";
    return messages[key][state];
  }
  function buildBiorhythm(profile = null, now = /* @__PURE__ */ new Date()) {
    const today = localDate(now), hasBirth = Boolean(profile?.birthISO && /^\d{4}-\d{2}-\d{2}$/.test(profile.birthISO));
    const days = hasBirth ? dayNumber(today) - dayNumber(profile.birthISO) : 0;
    const values2 = Object.fromEntries(CYCLES.map((cycle) => [cycle.key, Math.round(cycleValue(days, cycle.period))]));
    const rhythms = CYCLES.map((cycle) => ({ key: cycle.key, label: cycle.label, period: cycle.period, color: cycle.color, value: values2[cycle.key], status: phase(values2[cycle.key]), advice: advice(cycle.key, values2[cycle.key]) }));
    const score = Math.round((values2.physical + values2.emotional + values2.intellectual + 300) / 6);
    const summary = score >= 70 ? "\uB9AC\uB4EC\uC774 \uACE0\uB974\uAC8C \uD750\uB974\uB2C8 \uBB34\uB9AC \uC5C6\uB294 \uC18D\uB3C4\uB97C \uC720\uC9C0\uD574 \uBCF4\uC138\uC694." : score >= 48 ? "\uD65C\uB825\uACFC \uD734\uC2DD\uC744 \uC801\uC808\uD788 \uB098\uB204\uBA74 \uD3B8\uC548\uD55C \uD558\uB8E8\uB97C \uBCF4\uB0B4\uAE30 \uC88B\uC544\uC694." : "\uC5D0\uB108\uC9C0\uB97C \uC544\uAEF4 \uC4F0\uACE0 \uC911\uC694\uD55C \uC77C\uC740 \uC5EC\uC720\uB97C \uB450\uACE0 \uC0B4\uD3B4\uBCF4\uC138\uC694.";
    const keywords = [values2.physical >= 0 ? "\uD65C\uB825\uAD00\uB9AC" : "\uCDA9\uBD84\uD55C\uD734\uC2DD", values2.emotional >= 20 ? "\uAC10\uC815\uC5EC\uC720" : values2.emotional < 0 ? "\uB9C8\uC74C\uB3CC\uBD04" : "\uC548\uC815\uB9AC\uB4EC", values2.intellectual >= 20 ? "\uC9D1\uC911\uC591\uD638" : values2.intellectual < 0 ? "\uCC9C\uCC9C\uD788\uC815\uB9AC" : "\uCC28\uBD84\uD55C\uD310\uB2E8"];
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
  var BIRTH_YEAR_ADVICE_BY_YEAR = {
    1956: "\uACBD\uD5D8\uC5D0\uC11C \uC5BB\uC740 \uAE30\uC900\uC744 \uC0B4\uB824 \uC775\uC219\uD55C \uC77C\uBD80\uD130 \uCC28\uBD84\uD788 \uC815\uB9AC\uD574 \uBCF4\uC138\uC694.",
    1964: "\uC8FC\uBCC0\uC758 \uC870\uC5B8\uC744 \uCC38\uACE0\uD558\uB418 \uC911\uC694\uD55C \uC120\uD0DD\uC740 \uC790\uC2E0\uC758 \uC18D\uB3C4\uB85C \uC0B4\uD3B4\uBCF4\uC138\uC694.",
    1976: "\uC0C8\uB85C\uC6B4 \uC81C\uC548\uC740 \uC870\uAC74\uACFC \uC77C\uC815\uC744 \uD655\uC778\uD55C \uB4A4 \uC2E4\uCC9C \uAC00\uB2A5\uD55C \uBC94\uC704\uBD80\uD130 \uC2DC\uC791\uD574 \uBCF4\uC138\uC694.",
    1988: "\uC313\uC544 \uC628 \uC5ED\uB7C9\uC744 \uB4DC\uB7EC\uB0BC \uAE30\uD68C\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uD574 \uD558\uB098\uC529 \uC9C4\uD589\uD574 \uBCF4\uC138\uC694.",
    2e3: "\uAD00\uC2EC \uBD84\uC57C\uB97C \uB113\uD788\uAE30 \uC88B\uC740 \uB54C\uC785\uB2C8\uB2E4. \uC791\uC740 \uC2DC\uB3C4\uB85C \uACBD\uD5D8\uC744 \uC313\uC544 \uBCF4\uC138\uC694.",
    2012: "\uBC30\uC6C0\uACFC \uC0C8\uB85C\uC6B4 \uACBD\uD5D8\uC5D0 \uC5F4\uB9B0 \uD0DC\uB3C4\uAC00 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4. \uBB34\uB9AC\uD558\uC9C0 \uB9D0\uACE0 \uD55C \uAC78\uC74C\uC529 \uAC00\uC138\uC694.",
    2024: "\uC8FC\uBCC0\uC758 \uB530\uB73B\uD55C \uB3C4\uC6C0\uC744 \uBC1B\uC73C\uBA70 \uD3B8\uC548\uD55C \uC77C\uACFC\uB97C \uC774\uC5B4\uAC00 \uBCF4\uC138\uC694."
  };
  function validBirthDate(value2) {
    if (typeof value2 !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value2)) return false;
    const date = /* @__PURE__ */ new Date(`${value2}T00:00:00Z`);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value2;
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
    const rawScore = scoreFor(`${date}|${sign.id}|${birthYear || "guest"}`);
    const zodiacIndex = ZODIACS.findIndex((item) => item.id === sign.id);
    const baseYear = 1956 + (zodiacIndex - 8 + 12) % 12;
    const latestYear = baseYear + 12 * Math.floor((2004 - baseYear) / 12);
    const bornYears = Array.from({ length: 5 }, (_, i) => latestYear - 12 * i);
    const adviceOffset = hash4(`${date}|${sign.id}|year-advice`) % BIRTH_YEAR_ADVICE.length;
    const birthYears = bornYears.map((year, index) => {
      const adviceIndex = (index + adviceOffset) % BIRTH_YEAR_ADVICE.length, advice2 = BIRTH_YEAR_ADVICE_BY_YEAR[year];
      return { year, score: scoreFor(`${date}|${sign.id}|${year}`), advice: advice2 || BIRTH_YEAR_ADVICE[adviceIndex], adviceIndex: advice2 ? null : adviceIndex };
    });
    const hour = TWELVE_HOURS[hash4(`${date}|${sign.id}|hour`) % TWELVE_HOURS.length];
    const fields2 = makeAdvice(sign, rawScore, day);
    const fieldAverage = Math.round(fields2.reduce((total, field) => total + field.score, 0) / fields2.length);
    const score = Math.max(Math.min(...fields2.map((field) => field.score)), Math.min(Math.max(...fields2.map((field) => field.score)), fieldAverage + Math.max(-5, Math.min(5, rawScore - fieldAverage))));
    const fieldMinimum = Math.min(...fields2.map((field) => field.score));
    const fieldMaximum = Math.max(...fields2.map((field) => field.score));
    const scoredBirthYears = birthYears.map((item) => ({
      ...item,
      score: item.year === birthYear ? score : Math.max(fieldMinimum, Math.min(fieldMaximum, fieldAverage + (hash4(`${date}|${sign.id}|year-score|${item.year}`) % 11 - 5)))
    }));
    const summary = score >= 84 ? "\uCC28\uBD84\uD788 \uC6C0\uC9C1\uC774\uBA74 \uC791\uC740 \uC131\uACFC\uB97C \uB9CC\uB4E4\uAE30 \uC88B\uC740 \uD558\uB8E8\uC608\uC694." : score >= 73 ? "\uC8FC\uBCC0\uACFC \uD638\uD761\uC744 \uB9DE\uCD94\uBA70 \uC2E4\uC18D\uC744 \uC0B4\uD53C\uAE30 \uC88B\uC740 \uB0A0\uC774\uC5D0\uC694." : "\uC18D\uB3C4\uB97C \uB0AE\uCD94\uACE0 \uC911\uC694\uD55C \uC77C\uBD80\uD130 \uC815\uB9AC\uD558\uBA74 \uD55C\uACB0 \uD3B8\uC548\uD574\uC694.";
    const ownSign = getUserZodiac(profile);
    return { date, dateText: new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric", weekday: "long" }).format(now), sign, score, summary, keywords: sign.keywords, fields: fields2, birthYears: scoredBirthYears, hour: `${hour.name} (${hour.range})`, color: sign.color, direction: sign.direction, activity: sign.activity, ownZodiac: ownSign?.id || null, birthYear, hasBirth };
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
    const parts2 = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
    const dateKey = `${parts2.find((p) => p.type === "year").value}-${parts2.find((p) => p.type === "month").value}-${parts2.find((p) => p.type === "day").value}`;
    const current = READINGS[(Number(index) % READINGS.length + READINGS.length) % READINGS.length];
    const hour = TWELVE_HOURS[hash5(`${dateKey}|${index}|rest`) % TWELVE_HOURS.length];
    return { ...current, index: Number(index), dateText: dayText, hourLabel: `${hour.name} (${hour.range})` };
  }

  // src/almanac.js
  var import_manseryeok4 = __toESM(require_dist(), 1);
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
  function validIso(value2) {
    if (typeof value2 !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value2)) return false;
    const d = /* @__PURE__ */ new Date(`${value2}T00:00:00Z`);
    return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value2;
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
    const lunar = (0, import_manseryeok4.solarToLunar)(year, month, day);
    const lunarText = `${lunar.isLeapMonth ? "\uC724" : ""}\uC74C\uB825 ${lunar.year}\uB144 ${lunar.month}\uC6D4 ${lunar.day}\uC77C`;
    const noHands = [9, 10, 19, 20, 29, 30].includes(lunar.day);
    const seed = hash6(`${dateISO}|${dayPillar}|${lunar.month}-${lunar.day}`);
    const score = 60 + seed % 36;
    const summary = score >= 84 ? "\uCC28\uBD84\uD788 \uC815\uB9AC\uD558\uACE0 \uC57D\uC18D\uC744 \uC7A1\uAE30 \uBB34\uB09C\uD55C \uB0A0\uC774\uC5D0\uC694." : score >= 72 ? "\uACC4\uD68D\uC744 \uC0B4\uD53C\uBA70 \uC791\uC740 \uC77C\uC744 \uC9C4\uD589\uD558\uAE30 \uC88B\uC740 \uD750\uB984\uC774\uC5D0\uC694." : "\uC11C\uB450\uB974\uAE30\uBCF4\uB2E4 \uC5EC\uC720\uB97C \uB450\uACE0 \uC77C\uC815\uC744 \uC870\uC815\uD558\uBA74 \uD3B8\uC548\uD574\uC694.";
    const keywords = [...KEYWORD_PAIRS[(seed >>> 4) % KEYWORD_PAIRS.length], noHands ? "\uAC00\uBCBC\uC6B4\uC774\uB3D9" : "\uC18D\uB3C4\uC870\uC808"];
    const fields2 = [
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
    return { dateISO, dateText, solarText: `\uC591\uB825 ${year}\uB144 ${month}\uC6D4 ${day}\uC77C`, lunarText, dayPillar, dayHangul, noHands, score, summary, keywords, fields: fields2, luckyTime: `${lucky.name} (${lucky.range})`, avoidTime: `${avoid.name} (${avoid.range})`, direction: DIRECTIONS[seed % DIRECTIONS.length], tip: tips[(seed >>> 20) % tips.length] };
  }

  // node_modules/html-to-image/es/dom.js
  var handler = Object.freeze(/* @__PURE__ */ Object.create(null));
  function readDOMProperty(target, key) {
    const object = target == null ? target : Object(target);
    return Reflect.get(new Proxy(object, handler), key, target);
  }
  function copyDOMCollection(arrayLike) {
    const arr = [];
    const source = arrayLike == null ? arrayLike : Object(arrayLike);
    const proxy = new Proxy(source, handler);
    const length = Reflect.get(proxy, "length", arrayLike);
    for (let i = 0; i < length; i++) {
      arr.push(Reflect.get(proxy, i, arrayLike));
    }
    return arr;
  }
  function readDOMMethod(target, key) {
    const method2 = readDOMProperty(target, key);
    return ((...args) => Reflect.apply(method2, target, args));
  }
  function readOptionalDOMProperty(target, key) {
    return target == null ? void 0 : readDOMProperty(target, key);
  }
  function readOptionalDOMMethod(target, key) {
    return target == null ? void 0 : readDOMMethod(target, key);
  }
  function hasDOMProperty(key, target) {
    return Reflect.has(new Proxy(target, handler), key);
  }
  function writeDOMProperty(target, key, value2) {
    if (!Reflect.set(new Proxy(target, handler), key, value2, target)) {
      throw new TypeError("Cannot assign a DOM property");
    }
    return value2;
  }

  // node_modules/html-to-image/es/apply-style.js
  function applyStyle(node, options) {
    const style = readDOMProperty(node, "style");
    if (options.backgroundColor) {
      writeDOMProperty(style, "backgroundColor", options.backgroundColor);
    }
    if (options.width != null) {
      writeDOMProperty(style, "width", `${options.width}px`);
    }
    if (options.height != null) {
      writeDOMProperty(style, "height", `${options.height}px`);
    }
    const manual = options.style;
    if (manual != null) {
      Object.keys(manual).forEach((key) => {
        writeDOMProperty(style, key, manual[key]);
      });
    }
    return node;
  }

  // node_modules/html-to-image/es/style-serialization.js
  var family = (name) => /^(?:mask(?:-|$)|-webkit-mask(?:-|$))/.test(name);
  var borderInitial = [
    ["mask-border-source", "none"],
    ["mask-border-slice", "0"],
    ["mask-border-width", "auto"],
    ["mask-border-outset", "0"],
    ["mask-border-repeat", "stretch"],
    ["mask-border-mode", "alpha"],
    ["-webkit-mask-box-image-source", "none"],
    // Chromium's initial value keeps the fill keyword.
    ["-webkit-mask-box-image-slice", "0", "0 fill"],
    ["-webkit-mask-box-image-width", "auto"],
    ["-webkit-mask-box-image-outset", "0"],
    ["-webkit-mask-box-image-repeat", "stretch"]
  ];
  function boundaries(text, characters) {
    const result = [];
    let quote = "", comment = false, round = 0, square = 0, curly = 0;
    for (let i = 0; i < text.length; i += 1) {
      const c = text[i], next = text[i + 1];
      if (comment) {
        if (c === "*" && next === "/") {
          comment = false;
          i += 1;
        }
        continue;
      }
      if (c === "\\") {
        i += 1;
        continue;
      }
      if (quote) {
        if (c === quote)
          quote = "";
        continue;
      }
      if (c === "/" && next === "*") {
        comment = true;
        i += 1;
        continue;
      }
      if (c === '"' || c === "'") {
        quote = c;
        continue;
      }
      if (!round && !square && !curly && characters.includes(c))
        result.push(i);
      if (c === "(")
        round += 1;
      if (c === ")")
        round -= 1;
      if (c === "[")
        square += 1;
      if (c === "]")
        square -= 1;
      if (c === "{")
        curly += 1;
      if (c === "}")
        curly -= 1;
    }
    return quote || comment || round || square || curly ? void 0 : result;
  }
  function replaceDeclarations(text, spans, declarations) {
    for (let i = spans.length - 1; i >= 0; i -= 1) {
      const { start, end } = spans[i];
      text = text.slice(0, start) + (i === 0 ? declarations : "") + text.slice(end);
    }
    return spans.length ? text : text + declarations;
  }
  function serializeMaskStyle(style, native) {
    var _a;
    const getValue = readDOMMethod(style, "getPropertyValue");
    if (!borderInitial.some(([name, initial5, alternative]) => {
      const value2 = getValue(name);
      return value2 && value2 !== initial5 && value2 !== alternative;
    }))
      return native;
    const declared = copyDOMCollection(style);
    if (declared.includes("all"))
      return native;
    const marks = boundaries(native, ";");
    if (!marks)
      return native;
    const spans = [];
    let start = 0;
    for (let i = 0; i <= marks.length; i += 1) {
      const end = i < marks.length ? marks[i] : native.length;
      const text = native.slice(start, end);
      const colon = (_a = boundaries(text, ":")) === null || _a === void 0 ? void 0 : _a[0];
      const name = colon == null ? "" : text.slice(0, colon).trim().toLowerCase();
      if (name === "all" || family(name) && /\b(?:var|attr|env)\s*\(/i.test(text))
        return native;
      if (family(name))
        spans.push({ start, end: end < native.length ? end + 1 : end });
      start = end + 1;
    }
    const declarations = [];
    const names = declared.filter(family);
    for (let i = 0; i < names.length; i += 1) {
      const name = names[i];
      if ([
        "mask",
        "-webkit-mask",
        "mask-border",
        "-webkit-mask-box-image"
      ].includes(name))
        return native;
      const value2 = readDOMMethod(style, "getPropertyValue")(name);
      if (!value2 || /\b(?:var|attr|env)\s*\(/i.test(value2))
        return native;
      const priority = readDOMMethod(style, "getPropertyPriority")(name);
      declarations.push(`${name}:${value2}${priority ? "!important" : ""};`);
    }
    if (!declarations.length)
      return native;
    return replaceDeclarations(native, spans, declarations.join(""));
  }
  var cornerFamily = /^(?:corner(?:-[a-z]+)*|border(?:-[a-z]+)*-radius)$/;
  var cornerLonghand = /^(?:border-(?:top-(?:left|right)|bottom-(?:left|right)|(?:start|end)-(?:start|end))-radius|corner-(?:top-(?:left|right)|bottom-(?:left|right)|(?:start|end)-(?:start|end))-shape)$/;
  function rejectsCornerShorthand(name, value2) {
    return name.startsWith("corner") && !name.endsWith("-shape") && value2 !== "normal" && !readDOMMethod(CSS, "supports")(name, value2.replace(/\s*!important\s*$/i, ""));
  }
  function serializeCornerStyle(style, native) {
    var _a;
    const corners = native.matchAll(/(?:^|;)\s*(corner(?:-[a-z]+)*)\s*:([^;]*)/gi);
    if (!Array.from(corners).some(([, name, value2]) => rejectsCornerShorthand(name.toLowerCase(), value2.trim())))
      return native;
    const marks = boundaries(native, ";");
    if (!marks)
      return native;
    const spans = [];
    let start = 0;
    let rejected = false;
    for (let i = 0; i <= marks.length; i += 1) {
      const end = i < marks.length ? marks[i] : native.length;
      const text = native.slice(start, end);
      const colon = (_a = boundaries(text, ":")) === null || _a === void 0 ? void 0 : _a[0];
      const name = colon == null ? "" : text.slice(0, colon).trim().toLowerCase();
      if (name === "all")
        return native;
      if (colon != null && cornerFamily.test(name)) {
        const value2 = text.slice(colon + 1).trim();
        if (!cornerLonghand.test(name) && /\b(?:var|attr|env)\s*\(/i.test(value2))
          return native;
        rejected || (rejected = rejectsCornerShorthand(name, value2));
        spans.push({ start, end: end < native.length ? end + 1 : end });
      }
      start = end + 1;
    }
    if (!rejected)
      return native;
    const get2 = readDOMMethod(style, "getPropertyValue");
    const priority = readDOMMethod(style, "getPropertyPriority");
    const declarations = copyDOMCollection(style).filter((name) => cornerLonghand.test(name) && get2(name)).map((name) => `${name}:${get2(name)}${priority(name) ? "!important" : ""};`).join("");
    return declarations ? replaceDeclarations(native, spans, declarations) : native;
  }
  function serializeStyle(style, native = readDOMProperty(style, "cssText")) {
    return serializeCornerStyle(style, serializeMaskStyle(style, native));
  }
  function serializeStyleRule(rule) {
    var _a;
    let text = readDOMProperty(rule, "cssText");
    const brace = (_a = boundaries(text, "{")) === null || _a === void 0 ? void 0 : _a[0];
    let cursor = brace == null ? 0 : brace + 1;
    if (hasDOMProperty("style", rule)) {
      const style = readDOMProperty(rule, "style");
      const before = readDOMProperty(style, "cssText");
      const after = serializeStyle(style);
      if (before) {
        const at2 = text.indexOf(before, cursor);
        if (at2 < 0)
          return text;
        text = text.slice(0, at2) + after + text.slice(at2 + before.length);
        cursor = at2 + after.length;
      }
    }
    if (hasDOMProperty("cssRules", rule)) {
      const children = copyDOMCollection(readDOMProperty(rule, "cssRules"));
      for (let i = 0; i < children.length; i += 1) {
        const before = readDOMProperty(children[i], "cssText");
        const after = serializeStyleRule(children[i]);
        const at2 = text.indexOf(before, cursor);
        if (at2 < 0)
          return text;
        text = text.slice(0, at2) + after + text.slice(at2 + before.length);
        cursor = at2 + after.length;
      }
    }
    return text;
  }
  function serializeStyleRules(rules) {
    return copyDOMCollection(rules).map(serializeStyleRule).join("\n");
  }
  function preserveStyleAttributes(root) {
    const elements2 = [
      root,
      ...copyDOMCollection(readDOMMethod(root, "querySelectorAll")("[style]"))
    ];
    for (let i = 0; i < elements2.length; i += 1) {
      const node = elements2[i];
      if (!hasDOMProperty("style", node))
        continue;
      const style = readDOMProperty(node, "style");
      const native = readDOMMethod(node, "getAttribute")("style");
      if (native == null)
        continue;
      const serialized = serializeStyle(style, native);
      if (serialized !== native)
        readDOMMethod(node, "setAttribute")("style", serialized);
    }
  }
  function shareSVGPathStyles(svg, newName) {
    const paths = readDOMMethod(svg, "querySelectorAll")("path[style]:empty");
    if (paths.length < 2)
      return;
    const attribute = "data-html-to-image-style";
    if (readDOMMethod(svg, "querySelector")(`style,link,script,use,animate,animateMotion,animateTransform,set,[${attribute}]`))
      return;
    const namespace4 = "http://www.w3.org/2000/svg";
    const groups = /* @__PURE__ */ new Map();
    copyDOMCollection(paths).forEach((path3) => {
      if (readDOMProperty(path3, "namespaceURI") !== namespace4)
        return;
      const declarations = readDOMMethod(path3, "getAttribute")("style");
      if (!declarations)
        return;
      const group = groups.get(declarations);
      if (group)
        group.push(path3);
      else
        groups.set(declarations, [path3]);
    });
    const rules = [];
    let name;
    groups.forEach((group, declarations) => {
      if (group.length < 2 || /[{}@\\]|(?:url|src|image(?:-set)?|var|attr|env|gradient)\s*\(|\brevert(?:-layer)?\b/i.test(declarations) || !boundaries(declarations, ""))
        return;
      name !== null && name !== void 0 ? name : name = newName();
      const value2 = `${name}-${rules.length}`;
      const marker = ` ${attribute}="${value2}"`;
      const rule = `[${attribute}="${value2}"]{${declarations}}`;
      if (group.length * (declarations.length + ' style=""'.length) <= group.length * marker.length + rule.length + "<style></style>".length)
        return;
      rules.push(rule);
      group.forEach((path3) => {
        readDOMMethod(path3, "setAttribute")(attribute, value2);
        readDOMMethod(path3, "removeAttribute")("style");
      });
    });
    if (rules.length) {
      const style = readDOMMethod(readDOMProperty(svg, "ownerDocument"), "createElementNS")(namespace4, "style");
      writeDOMProperty(style, "textContent", rules.join(""));
      readDOMMethod(svg, "insertBefore")(style, readDOMProperty(svg, "firstChild"));
    }
  }

  // node_modules/html-to-image/es/css-animation-snapshots.js
  var fields = [
    "animation-name",
    "animation-duration",
    "animation-delay",
    "animation-play-state",
    "animation-iteration-count",
    "animation-direction",
    "animation-fill-mode",
    "animation-timing-function"
  ];
  var serial = 0;
  var unsupported = Object.freeze({ kind: "unsupported-css-animation" });
  var reject = () => {
    throw unsupported;
  };
  var get = (prototype, key, receiver) => {
    var _a;
    const getter = (_a = Object.getOwnPropertyDescriptor(prototype, key)) === null || _a === void 0 ? void 0 : _a.get;
    return getter ? Reflect.apply(getter, receiver, []) : void 0;
  };
  var property = (style, name) => readDOMMethod(style, "getPropertyValue")(name);
  var inline = (copy) => readDOMProperty(copy, "style");
  function values(style) {
    const result = {};
    fields.forEach((name) => {
      result[name] = {
        value: String(property(style, name)),
        priority: String(readDOMMethod(style, "getPropertyPriority")(name))
      };
    });
    return result;
  }
  function time(value2) {
    const match = /^([-+]?(?:\d+\.?\d*|\.\d+))(ms|s)$/.exec(value2);
    if (!match)
      return reject();
    const result = Number(match[1]) * (match[2] === "s" ? 1e3 : 1);
    return Number.isFinite(result) ? result : reject();
  }
  function fieldValue(field, value2) {
    if (!value2 || /\b(?:var|env)\(/i.test(value2) || /^(?:inherit|initial|unset|revert|revert-layer)$/i.test(value2) || value2.includes(","))
      return reject();
    if (field === "animation-duration" || field === "animation-delay")
      time(value2);
    return value2;
  }
  function selector(value2) {
    if (value2.includes("\\"))
      return reject();
    let pseudo = null;
    if (value2.endsWith("::before"))
      pseudo = "::before";
    else if (value2.endsWith("::after"))
      pseudo = "::after";
    const base = pseudo ? value2.slice(0, -pseudo.length) : value2;
    const parts2 = [];
    let part = "";
    let quote = "";
    let bracket = 0;
    let paren = 0;
    for (let index = 0; index < base.length; index += 1) {
      const char = base[index];
      if (quote) {
        part += char;
        if (char === quote)
          quote = "";
        continue;
      }
      if (char === '"' || char === "'") {
        quote = char;
        part += char;
        continue;
      }
      if (char === "[")
        bracket += 1;
      if (char === "]")
        bracket -= 1;
      if (!bracket && char === "(")
        paren += 1;
      if (!bracket && char === ")")
        paren -= 1;
      if (!bracket && !paren && char === ",")
        return reject();
      if (!bracket && !paren && /[\s>+~]/.test(char)) {
        if (part)
          parts2.push(part);
        part = "";
        continue;
      }
      part += char;
    }
    if (part)
      parts2.push(part);
    if (quote || bracket || paren || !parts2.length)
      return reject();
    parts2.forEach((compound) => {
      var _a;
      const masked = compound.replace(/\[([^\]]+)\]/g, (_text, body) => {
        var _a2;
        const attribute = (_a2 = /^\s*([\w-]+)/.exec(body)) === null || _a2 === void 0 ? void 0 : _a2[1];
        if (!attribute || attribute.toLowerCase() === "style")
          return reject();
        return ".attribute";
      }).replace(/:not\(\.attribute\)/g, "");
      if (!/^(?:[A-Za-z][\w-]*|\*)?(?:[.#][\w-]+)*$/.test(masked))
        return reject();
      const type = (_a = /^[A-Za-z][\w-]*/.exec(masked)) === null || _a === void 0 ? void 0 : _a[0];
      if (type && type !== type.toLowerCase())
        return reject();
      if ((type === null || type === void 0 ? void 0 : type.toLowerCase()) === "style" || !type && !/[.#]/.test(masked))
        return reject();
    });
    return { base, pseudo };
  }
  function parse(text) {
    if (text.includes("\\"))
      return reject();
    if (/@(?:import|layer|supports|media|property|scope|container|namespace|starting-style|font-face)\b/i.test(text))
      return reject();
    const doc = readDOMMethod(readDOMProperty(document, "implementation"), "createHTMLDocument")();
    const parser = readDOMMethod(doc, "createElement")("style");
    writeDOMProperty(parser, "textContent", text);
    readDOMMethod(readDOMProperty(doc, "head"), "append")(parser);
    try {
      const sheet = readDOMProperty(parser, "sheet");
      if (!sheet)
        return reject();
      const result = [];
      Array.from(readDOMProperty(sheet, "cssRules")).forEach((rule) => {
        var _a;
        if (readDOMProperty(rule, "type") === CSSRule.KEYFRAMES_RULE) {
          const keyframes = rule;
          Array.from(readDOMProperty(keyframes, "cssRules")).forEach((frame) => {
            const style2 = readDOMProperty(frame, "style");
            if (!/^translateX\([-+]?(?:\d+\.?\d*|\.\d+)px\)$/.test(property(style2, "transform")) || Array.from(style2).some((name) => name !== "transform"))
              return reject();
          });
          result.push({
            kind: "keyframes",
            name: String(readDOMProperty(keyframes, "name")),
            text: String(readDOMProperty(rule, "cssText")),
            selector: "",
            base: "",
            pseudo: null,
            values: {}
          });
          return;
        }
        if (readDOMProperty(rule, "type") !== CSSRule.STYLE_RULE)
          return reject();
        const styleRule = rule;
        if ((_a = readDOMProperty(styleRule, "cssRules")) === null || _a === void 0 ? void 0 : _a.length)
          return reject();
        const style = readDOMProperty(styleRule, "style");
        if (property(style, "all"))
          return reject();
        const sel = String(readDOMProperty(styleRule, "selectorText")), parsed = selector(sel);
        const declarations = {};
        fields.forEach((field) => {
          const value2 = property(style, field);
          if (value2)
            declarations[field] = {
              value: fieldValue(field, String(value2)),
              priority: String(readDOMMethod(style, "getPropertyPriority")(field))
            };
        });
        result.push(Object.assign(Object.assign({ kind: "style", selector: sel }, parsed), { values: declarations, text: String(readDOMProperty(rule, "cssText")), name: "" }));
      });
      return result;
    } finally {
      readDOMMethod(parser, "remove")();
    }
  }
  function stylesheetLink(node) {
    return String(readDOMMethod(node, "getAttribute")("rel") || "").toLowerCase().split(/[\t\n\f\r ]+/).includes("stylesheet");
  }
  function sheetText(node) {
    const tag = readDOMProperty(node, "localName");
    const media = readDOMMethod(node, "getAttribute")("media");
    const type = readDOMMethod(node, "getAttribute")("type");
    if (media && media.trim() !== "all" || type && type.trim().toLowerCase() !== "text/css")
      return reject();
    if (readDOMProperty(node, "disabled"))
      return reject();
    if (tag === "style")
      return String(readDOMProperty(node, "textContent") || "");
    if (tag !== "link" || !stylesheetLink(node))
      return reject();
    const href = readDOMMethod(node, "getAttribute")("href") || "";
    if (/[?#]/.test(href))
      return reject();
    const match = /^data:text\/css(?:;charset=utf-8)?,([\s\S]*)$/i.exec(href);
    if (!match)
      return reject();
    const text = decodeURIComponent(match[1]);
    if (!/;charset=utf-8,/i.test(href) && Array.from(text).some((char) => char.charCodeAt(0) > 127))
      return reject();
    return text;
  }
  function readSnapshot(animation, effect, pseudo) {
    const name = get(CSSAnimation.prototype, "animationName", animation);
    const timing = readDOMMethod(effect, "getTiming")();
    const computed = readDOMMethod(effect, "getComputedTiming")();
    const rawFrames = readDOMMethod(effect, "getKeyframes")();
    const duration = readDOMProperty(timing, "duration"), delay = readDOMProperty(timing, "delay");
    const current = readDOMProperty(animation, "currentTime");
    const progress = readDOMProperty(computed, "progress");
    if (!name || typeof current !== "number" || !Number.isFinite(current) || typeof duration !== "number" || !Number.isFinite(duration) || duration <= 0 || typeof delay !== "number" || !Number.isFinite(delay) || progress == null || progress <= 0 || progress >= 1 || readDOMProperty(timing, "direction") !== "normal" || readDOMProperty(timing, "iterations") !== 1 || readDOMProperty(timing, "iterationStart") !== 0 || readDOMProperty(timing, "endDelay") !== 0 || readDOMProperty(timing, "easing") !== "linear" || get(KeyframeEffect.prototype, "composite", effect) !== "replace")
      return reject();
    const frames = [];
    for (let i = 0; i < readDOMProperty(rawFrames, "length"); i += 1) {
      const raw = readDOMProperty(rawFrames, i);
      const offset = readDOMProperty(raw, "computedOffset"), transform = readDOMProperty(raw, "transform");
      if (Object.keys(raw).some((key) => ![
        "offset",
        "computedOffset",
        "easing",
        "composite",
        "transform"
      ].includes(key)) || typeof offset !== "number" || !Number.isFinite(offset) || typeof transform !== "string" || !/^translateX\([-+]?(?:\d+\.?\d*|\.\d+)px\)$/.test(transform) || readDOMProperty(raw, "easing") !== "linear" || !["auto", "replace"].includes(String(readDOMProperty(raw, "composite"))))
        return reject();
      frames.push({ offset, transform });
    }
    if (frames.some((frame, index) => index > 0 && frame.offset <= frames[index - 1].offset) || !frames.some((frame) => frame.offset === 0) || !frames.some((frame) => frame.offset === 1))
      return reject();
    return {
      name: String(name),
      pseudo,
      time: current,
      duration,
      delay,
      fill: String(readDOMProperty(timing, "fill")),
      frames
    };
  }
  function path(root, target) {
    const result = [];
    let current = target;
    const visited = /* @__PURE__ */ new Set();
    while (current !== root) {
      if (visited.has(current))
        return reject();
      visited.add(current);
      const parent = get(Node.prototype, "parentElement", current);
      if (!parent)
        return reject();
      result.unshift(copyDOMCollection(get(Element.prototype, "children", parent)).indexOf(current));
      current = parent;
    }
    return result;
  }
  function at(root, indices) {
    let current = root;
    indices.forEach((index) => {
      var _a;
      const child = (_a = get(Element.prototype, "children", current)) === null || _a === void 0 ? void 0 : _a[index];
      if (!child)
        return reject();
      current = child;
    });
    return current;
  }
  function literalCopy(svg, privateNonce) {
    const html5 = get(Element.prototype, "outerHTML", svg);
    if (html5 == null || /\sis\s*=/i.test(html5))
      return reject();
    const literals = [];
    const pending2 = [{ node: svg, parent: -1 }];
    while (pending2.length) {
      const { node, parent } = pending2.pop();
      const type = get(Node.prototype, "nodeType", node);
      if (type === Node.TEXT_NODE) {
        const text = get(Node.prototype, "nodeValue", node);
        if (text.includes(privateNonce) || /\battr\(\s*style\b/i.test(text))
          return reject();
        literals.push({ parent, text });
        continue;
      }
      if (type !== Node.ELEMENT_NODE)
        return reject();
      const element = node;
      const namespace4 = get(Element.prototype, "namespaceURI", element);
      const local = get(Element.prototype, "localName", element);
      if (!["http://www.w3.org/1999/xhtml", "http://www.w3.org/2000/svg"].includes(namespace4 || "") || local.includes("-") || ["template", "script"].includes(local.toLowerCase()))
        return reject();
      const prefix = get(Element.prototype, "prefix", element);
      const attributes = [];
      const list = get(Element.prototype, "attributes", element);
      copyDOMCollection(list).forEach((attr) => {
        const localName = get(Attr.prototype, "localName", attr);
        const attrPrefix = get(Attr.prototype, "prefix", attr);
        if (localName === "is" && !attrPrefix)
          return reject();
        const attrNamespace = get(Attr.prototype, "namespaceURI", attr);
        const raw = get(Attr.prototype, "value", attr);
        if (raw.includes(privateNonce) || /\battr\(\s*style\b/i.test(raw))
          return reject();
        const value2 = localName === "style" && !attrPrefix && !attrNamespace && hasDOMProperty("style", element) ? serializeStyle(inline(element), raw) : raw;
        if (value2.includes(privateNonce) || /\battr\(\s*style\b/i.test(value2))
          return reject();
        attributes.push({
          namespace: attrNamespace,
          name: attrPrefix ? `${attrPrefix}:${localName}` : localName,
          value: value2
        });
      });
      const index = literals.length;
      literals.push({
        parent,
        namespace: namespace4,
        name: prefix ? `${prefix}:${local}` : local,
        attributes
      });
      const children = get(Node.prototype, "childNodes", node);
      for (let i = children.length - 1; i >= 0; i -= 1)
        pending2.push({ node: children[i], parent: index });
    }
    const doc = readDOMMethod(readDOMProperty(document, "implementation"), "createHTMLDocument")();
    const baseURI = String(readDOMProperty(get(Node.prototype, "ownerDocument", svg), "baseURI"));
    const base = readDOMMethod(doc, "createElement")("base");
    readDOMMethod(base, "setAttribute")("href", baseURI);
    readDOMMethod(readDOMProperty(doc, "head"), "append")(base);
    const copies = [];
    literals.forEach((literal) => {
      let copy;
      if ("text" in literal)
        copy = readDOMMethod(doc, "createTextNode")(literal.text);
      else {
        const element = readDOMMethod(doc, "createElementNS")(literal.namespace, literal.name);
        literal.attributes.forEach((attr) => readDOMMethod(element, "setAttributeNS")(attr.namespace, attr.name, attr.value));
        copy = element;
      }
      copies.push(copy);
      if (literal.parent >= 0)
        readDOMMethod(copies[literal.parent], "appendChild")(copy);
    });
    return copies[0];
  }
  var CSSAnimationSnapshots = class {
    constructor() {
      this.sheets = [];
      this.blocked = false;
      this.prepared = false;
      this.closed = false;
    }
    rememberStylesheet(source, copy) {
      if (this.closed)
        return;
      const tag = readDOMProperty(source, "localName");
      if (tag !== "style" && tag !== "link")
        return;
      if (tag === "link" && !stylesheetLink(source))
        return;
      try {
        this.sheets.push({ copy, text: sheetText(source) });
      } catch (_a) {
        this.blocked = true;
      }
    }
    observe(source, copy, style, selected, pseudo = null) {
      var _a, _b;
      if (this.closed)
        return;
      if (!property(style, "animation-name") || property(style, "animation-name") === "none")
        return;
      try {
        if (selected != null || readDOMProperty(source, "namespaceURI") !== "http://www.w3.org/1999/xhtml" || readDOMProperty(source, "localName") !== readDOMProperty(copy, "localName") || readDOMProperty(source, "localName").includes("-") || readDOMProperty(source, "localName") === "form" || readDOMMethod(source, "getRootNode")() !== readDOMProperty(source, "ownerDocument") || readDOMProperty(source, "assignedSlot") || typeof CSSAnimation === "undefined" || !((_a = Object.getOwnPropertyDescriptor(KeyframeEffect.prototype, "target")) === null || _a === void 0 ? void 0 : _a.get) || !((_b = Object.getOwnPropertyDescriptor(KeyframeEffect.prototype, "pseudoElement")) === null || _b === void 0 ? void 0 : _b.get))
          return reject();
        const animations2 = readDOMMethod(source, "getAnimations")({ subtree: true });
        let found;
        for (let i = 0; i < readDOMProperty(animations2, "length"); i += 1) {
          const animation = readDOMProperty(animations2, i), effect = readDOMProperty(animation, "effect");
          if (!effect || get(KeyframeEffect.prototype, "target", effect) !== source || get(KeyframeEffect.prototype, "pseudoElement", effect) !== pseudo)
            continue;
          if (found)
            return reject();
          found = readSnapshot(animation, effect, pseudo);
        }
        if (!found)
          return;
        if (this.target)
          return reject();
        this.target = {
          copy,
          snapshot: found,
          sourceTransform: String(property(style, "transform"))
        };
      } catch (_c) {
        this.blocked = true;
      }
    }
    rememberPseudo(copy, pseudo, helper, helperSelector) {
      var _a;
      if (this.closed)
        return;
      if (((_a = this.target) === null || _a === void 0 ? void 0 : _a.copy) !== copy || this.target.snapshot.pseudo !== pseudo)
        return;
      this.target.helper = helper;
      this.target.helperSelector = helperSelector;
    }
    sealBaseline(copy) {
      if (this.closed)
        return;
      const target = this.target;
      if (!target || target.copy !== copy)
        return;
      try {
        if (target.snapshot.pseudo) {
          if (!target.helper)
            return reject();
          target.helperText = String(readDOMProperty(target.helper, "textContent") || "");
          target.helperRules = parse(target.helperText);
          const rule = target.helperRules.find((r) => r.selector === target.helperSelector);
          if (!rule || fields.some((field) => !rule.values[field]))
            return reject();
          target.baseline = rule.values;
        } else {
          if (property(inline(copy), "transform") !== target.sourceTransform)
            return reject();
          target.baseline = values(inline(copy));
          if (fields.some((field) => !target.baseline[field].value))
            return reject();
        }
      } catch (_a) {
        this.blocked = true;
      }
    }
    prepareSources(root, sourceOf) {
      const target = this.target;
      if (this.closed || this.blocked || !target)
        return;
      try {
        const source = sourceOf(target.copy);
        if (!source || !target.baseline)
          return reject();
        const candidates2 = /* @__PURE__ */ new Map();
        this.sheets.forEach((sheet) => {
          sheet.rules = parse(sheet.text);
          sheet.rules.forEach((rule) => {
            if (rule.kind === "keyframes") {
              if (rule.name !== target.snapshot.name)
                return reject();
              return;
            }
            if (rule.pseudo !== target.snapshot.pseudo || !Object.keys(rule.values).length)
              return;
            if (!readDOMMethod(source, "matches")(rule.base))
              return reject();
            fields.forEach((field) => {
              const declaration = rule.values[field];
              if (!declaration)
                return;
              const value2 = declaration.value;
              if (field === "animation-name" && value2 !== target.snapshot.name && value2 !== "none")
                return reject();
              const canonical = field === "animation-duration" || field === "animation-delay" ? String(time(value2)) : value2;
              if (candidates2.has(field) && candidates2.get(field) !== canonical)
                return reject();
              candidates2.set(field, canonical);
            });
          });
        });
        if (!readDOMMethod(root, "contains")(target.copy))
          return reject();
        this.prepared = true;
      } catch (_a) {
        this.blocked = true;
      }
    }
    get eligible() {
      return !this.closed && !!this.target && !this.blocked && this.prepared;
    }
    transform(svg, check) {
      check();
      try {
        if (!this.eligible)
          return void 0;
        let result;
        try {
          result = this.makeCopy(svg);
        } catch (_a) {
        }
        check();
        return result;
      } finally {
        this.clear();
      }
    }
    makeCopy(svg) {
      const target = this.target;
      const dto = target.snapshot, baseline = target.baseline;
      if (copyDOMCollection(readDOMProperty(svg, "children")).some((n) => readDOMProperty(n, "localName") === "style"))
        return reject();
      const fo = copyDOMCollection(readDOMProperty(svg, "children")).find((n) => readDOMProperty(n, "localName") === "foreignObject");
      const root = fo && readDOMProperty(fo, "firstElementChild");
      if (!root || !readDOMMethod(root, "contains")(target.copy))
        return reject();
      const targetPath2 = path(root, target.copy);
      const nonce = `hti_animation_${serial++}_${Math.random().toString(36).slice(2)}`;
      const prefix = `--${nonce}-`, name = `${nonce}_frames`;
      const privateField = (field) => prefix + field.slice(10);
      const snapshot = {
        "animation-name": name,
        "animation-duration": `${dto.duration}ms`,
        "animation-delay": `${dto.delay - dto.time}ms`,
        "animation-play-state": "paused",
        "animation-iteration-count": "1",
        "animation-direction": "normal",
        "animation-fill-mode": dto.fill,
        "animation-timing-function": "linear"
      };
      const mapped = (field, value2, unchanged) => {
        if (field === "animation-name" && value2 === "none")
          return "none";
        if (unchanged)
          return snapshot[field];
        if (field === "animation-delay") {
          time(value2);
          return value2;
        }
        if (field === "animation-play-state" && value2 === "paused")
          return value2;
        if (field === "animation-duration" && time(value2) === dto.duration)
          return value2;
        return reject();
      };
      const mirrored = [], seen = /* @__PURE__ */ new Set();
      const finalSheets2 = copyDOMCollection(readDOMMethod(root, "querySelectorAll")("style,link"));
      finalSheets2.forEach((copy2) => {
        if (readDOMProperty(copy2, "localName") === "link" && !stylesheetLink(copy2))
          return;
        const text = sheetText(copy2);
        if (text.includes(prefix) || text.includes(name))
          return reject();
        const rules = parse(text), owner = this.sheets.find((sheet) => sheet.copy === copy2);
        const initial5 = (owner === null || owner === void 0 ? void 0 : owner.rules) || (copy2 === target.helper ? target.helperRules : void 0);
        if (initial5 && (initial5.length !== rules.length || initial5.some((r, i) => r.kind !== rules[i].kind || r.selector !== rules[i].selector)))
          return reject();
        seen.add(copy2);
        rules.forEach((rule, index) => {
          const original = initial5 === null || initial5 === void 0 ? void 0 : initial5[index];
          if (rule.kind === "keyframes") {
            if (!original || original.text !== rule.text || rule.name !== dto.name)
              return reject();
            return;
          }
          if (original && fields.some((field) => original.values[field] && !rule.values[field]))
            return reject();
          if (rule.pseudo !== dto.pseudo)
            return;
          if (original && Object.keys(rule.values).length && !readDOMMethod(target.copy, "matches")(rule.base))
            return reject();
          if (!readDOMMethod(target.copy, "matches")(rule.base))
            return;
          const declarations = [];
          fields.forEach((field) => {
            const item = rule.values[field];
            if (!item)
              return;
            const prior = original === null || original === void 0 ? void 0 : original.values[field];
            const unchanged = !!prior && prior.value === item.value && prior.priority === item.priority;
            declarations.push(`${privateField(field)}:${mapped(field, item.value, unchanged)}${item.priority ? "!important" : ""};`);
          });
          if (declarations.length)
            mirrored.push(`${rule.selector}{${declarations.join("")}}`);
        });
      });
      if (this.sheets.some((sheet) => !seen.has(sheet.copy)) || target.helper && !seen.has(target.helper))
        return reject();
      if (dto.pseudo && (!target.helperSelector || !readDOMMethod(target.copy, "matches")(selector(target.helperSelector).base)))
        return reject();
      const inlineValues = dto.pseudo ? void 0 : values(inline(target.copy));
      const finalInline = {};
      if (inlineValues)
        fields.forEach((field) => {
          const item = inlineValues[field], prior = baseline[field];
          fieldValue(field, item.value);
          finalInline[field] = {
            value: mapped(field, item.value, item.value === prior.value && item.priority === prior.priority),
            priority: item.priority
          };
        });
      const keyframes = `@keyframes ${name}{${dto.frames.map((f) => `${f.offset * 100}%{transform:${f.transform};animation-timing-function:linear;}`).join("")}}`;
      const targetSelector = `:root>foreignObject>${["*:nth-child(1)", ...targetPath2.map((i) => `*:nth-child(${i + 1})`)].join(">")}`;
      const important = dto.pseudo ? `@layer ${nonce}{${targetSelector}${dto.pseudo}{${fields.map((field) => `${field}:var(${privateField(field)})!important;`).join("")}}}` : "";
      const copy = literalCopy(svg, nonce);
      const doc = get(Node.prototype, "ownerDocument", copy);
      const copyFO = copyDOMCollection(readDOMProperty(copy, "children")).find((n) => readDOMProperty(n, "localName") === "foreignObject");
      const copiedTarget = at(readDOMProperty(copyFO, "firstElementChild"), targetPath2);
      if (inlineValues) {
        const style2 = inline(copiedTarget);
        fields.forEach((field) => readDOMMethod(style2, "setProperty")(privateField(field), finalInline[field].value, finalInline[field].priority));
        fields.forEach((field) => readDOMMethod(style2, "setProperty")(field, `var(${privateField(field)})`, "important"));
      }
      const style = readDOMMethod(doc, "createElementNS")("http://www.w3.org/2000/svg", "style");
      writeDOMProperty(style, "textContent", `${important}
${keyframes}
${mirrored.join("\n")}`);
      readDOMMethod(copy, "insertBefore")(style, readDOMProperty(copy, "firstChild"));
      return copy;
    }
    clear() {
      this.closed = true;
      this.target = void 0;
      this.sheets = [];
      this.prepared = false;
      this.blocked = true;
    }
  };

  // node_modules/html-to-image/es/resource-loader.js
  function replaceCacheBuster(url, replacements) {
    const previous = [];
    const fields2 = url.search ? url.search.slice(1).split("&") : [];
    const next = [];
    const insert = () => replacements.forEach((item) => next.push(item));
    fields2.forEach((field) => {
      if (new URLSearchParams("&" + field).has("_htmlToImage")) {
        if (!previous.length)
          insert();
        previous.push(field);
      } else
        next.push(field);
    });
    if (!previous.length)
      insert();
    url.search = next.length ? "?" + next.join("&") : "";
    return previous;
  }
  async function resolveWithAbort(resolver, request, context) {
    const { signal } = context;
    let abort;
    const cancelled = new Promise((resolve, reject2) => {
      abort = () => reject2(signal.reason);
      signal.addEventListener("abort", abort, { once: true });
      if (signal.aborted)
        abort();
    });
    const pending2 = Promise.resolve().then(() => {
      if (signal.aborted)
        throw signal.reason;
      return resolver(request, context);
    });
    try {
      return await Promise.race([pending2, cancelled]);
    } finally {
      signal.removeEventListener("abort", abort);
    }
  }
  var ResourceResolverError = class _ResourceResolverError extends Error {
    constructor(cause) {
      super("Custom resource resolver failed");
      this.cause = cause;
      this.name = "ResourceResolverError";
      Object.setPrototypeOf(this, _ResourceResolverError.prototype);
    }
  };
  var ResourceFetchError = class _ResourceFetchError extends Error {
    constructor(message, status) {
      super(message);
      this.status = status;
      Object.setPrototypeOf(this, _ResourceFetchError.prototype);
    }
  };
  function errorMessage(error) {
    return error instanceof Error ? error.message : String(error);
  }
  function firstMediaType(type) {
    let quoted = false;
    let escaped = false;
    for (let i = 0; i < type.length; i += 1) {
      const char = type[i];
      if (escaped)
        escaped = false;
      else if (quoted && char === "\\")
        escaped = true;
      else if (char === '"')
        quoted = !quoted;
      else if (char === "," && !quoted)
        return type.slice(0, i).trim();
    }
    return type;
  }
  function blobToDataURL(blob) {
    return new Promise((resolve, reject2) => {
      const mediaType = firstMediaType(blob.type);
      const readable = mediaType === blob.type ? blob : blob.slice(0, blob.size, mediaType);
      const reader = new FileReader();
      reader.onerror = () => reject2(reader.error);
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(readable);
    });
  }
  var ResourceLoader = class {
    constructor(options, context, warn = () => {
    }) {
      this.options = options;
      this.context = context;
      this.warn = warn;
      this.pending = /* @__PURE__ */ new Map();
      this.responseURLs = /* @__PURE__ */ new Map();
      this.customResponses = /* @__PURE__ */ new Set();
    }
    reportFailure(resource, kind, error, fallback, { reason = "unavailable", prefix = "" } = {}) {
      var _a, _b;
      const { signal } = this.context;
      if (signal.aborted)
        throw signal.reason;
      const status = error instanceof ResourceFetchError ? error.status : void 0;
      if (error instanceof ResourceFetchError)
        reason = status === void 0 ? "network" : "http";
      if (error instanceof ResourceResolverError) {
        reason = "resolver";
        error = error.cause;
      }
      const diagnostic = Object.freeze(Object.assign(Object.assign({
        code: "resource-error",
        resource: (_b = (_a = /^data:[^;,]{0,80}/i.exec(resource)) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : resource,
        kind,
        reason
      }, status === void 0 ? {} : { status }), { fallback, message: prefix + errorMessage(error) }));
      this.warn(diagnostic);
      return diagnostic;
    }
    key(url, kind, contentType) {
      var _a, _b, _c, _d;
      const shareFont = kind === "font" && /^https?:\/\//i.test(url) && ((_b = (_a = this.options.fetchRequestInit) === null || _a === void 0 ? void 0 : _a.method) !== null && _b !== void 0 ? _b : "GET").toUpperCase() === "GET" && !((_c = this.options.resources) === null || _c === void 0 ? void 0 : _c.resolve) && !((_d = this.options.plugins) === null || _d === void 0 ? void 0 : _d.some((plugin) => plugin.resolveResource));
      const identity = this.options.includeQueryParams === false ? url.replace(/\?.*/, "") : url;
      return JSON.stringify([
        shareFont ? identity.split("#", 1)[0] : identity,
        kind,
        contentType
      ]);
    }
    responseURL(url, kind, contentType) {
      return this.responseURLs.get(this.key(url, kind, contentType)) || url;
    }
    isCustomResponse(url, kind, contentType) {
      return this.customResponses.has(this.key(url, kind, contentType));
    }
    load(url, kind, contentType) {
      const key = this.key(url, kind, contentType);
      const existing = this.pending.get(key);
      if (existing)
        return existing;
      const request = this.fetch(url, kind, contentType).then((result) => {
        if (this.pending.get(key) === request) {
          this.responseURLs.set(key, result.url);
          if (result.custom)
            this.customResponses.add(key);
        }
        return result.blob;
      });
      this.pending.set(key, request);
      request.catch(() => {
        if (this.pending.get(key) === request)
          this.pending.delete(key);
      });
      return request;
    }
    async fetch(url, kind, contentType) {
      var _a;
      const { signal } = this.context;
      if (signal.aborted)
        throw signal.reason;
      const request = Object.freeze({ url, kind, contentType });
      const resolvers = [
        (_a = this.options.resources) === null || _a === void 0 ? void 0 : _a.resolve,
        ...(this.options.plugins || []).map((plugin) => plugin.resolveResource)
      ];
      for (let i = 0; i < resolvers.length; i += 1) {
        const resolve = resolvers[i];
        if (!resolve)
          continue;
        try {
          const result = await resolveWithAbort(resolve, request, this.context);
          if (signal.aborted)
            throw signal.reason;
          if (result === void 0)
            continue;
          if (result == null || typeof result.arrayBuffer !== "function")
            throw new TypeError("Resource resolvers must return a Blob or undefined");
          return { blob: result, url, custom: true };
        } catch (cause) {
          if (signal.aborted)
            throw signal.reason;
          const error = new ResourceResolverError(cause);
          try {
            this.reportFailure(url, kind, error, "reject");
          } catch (_b) {
          }
          throw error;
        }
      }
      const requestURL = new URL(url, readDOMProperty(document, "baseURI"));
      requestURL.hash = "";
      const originalURL = requestURL.href;
      let originalNonce = [];
      let nonce;
      if (this.options.cacheBust) {
        nonce = String(Date.now());
        originalNonce = replaceCacheBuster(requestURL, ["_htmlToImage=" + nonce]);
      }
      let response;
      try {
        response = await fetch(requestURL.href, Object.assign(Object.assign({}, this.options.fetchRequestInit), { signal }));
      } catch (error) {
        if (signal.aborted)
          throw signal.reason;
        throw new ResourceFetchError(errorMessage(error));
      }
      if (!response.ok) {
        throw new ResourceFetchError(`Resource request failed (${response.status}): ${url}`, response.status || void 0);
      }
      const finalURL = new URL(response.url || requestURL.href);
      if (nonce && finalURL.searchParams.get("_htmlToImage") === nonce) {
        replaceCacheBuster(finalURL, originalNonce);
      }
      let blob = await response.blob();
      if (kind === "stylesheet") {
        const type = firstMediaType(response.headers.get("Content-Type") || "");
        if (/;\s*charset\s*=/i.test(type) && type !== blob.type)
          blob = blob.slice(0, blob.size, type);
      }
      return {
        blob,
        // A transport cache-buster is not part of the SVG document identity.
        url: response.url === requestURL.href ? originalURL : finalURL.href,
        custom: false
      };
    }
    clear() {
      this.pending.clear();
      this.responseURLs.clear();
      this.customResponses.clear();
    }
  };

  // node_modules/html-to-image/es/task.js
  var tasks = /* @__PURE__ */ new WeakMap();
  function getTask(options) {
    return tasks.get(options);
  }
  function copyOptions(defaults2, overrides = {}) {
    const options = Object.assign(Object.assign({}, defaults2), overrides);
    options.style = Object.assign(Object.assign({}, defaults2.style), overrides.style);
    options.resources = Object.assign(Object.assign({}, defaults2.resources), overrides.resources);
    options.plugins = [
      ...defaults2.plugins || [],
      ...overrides.plugins || []
    ].map((plugin) => Object.freeze(Object.assign({}, plugin)));
    options.exclude = options.exclude ? [...options.exclude] : void 0;
    options.includeStyleProperties = options.includeStyleProperties ? [...options.includeStyleProperties] : void 0;
    if (options.fetchRequestInit) {
      options.fetchRequestInit = Object.assign(Object.assign({}, options.fetchRequestInit), { headers: new Headers(options.fetchRequestInit.headers) });
    }
    return options;
  }
  var CaptureTask = class {
    getSVGTransform() {
      if (!this.cssAnimations.eligible) {
        this.cssAnimations.clear();
        return void 0;
      }
      return this.transformSVG.bind(this);
    }
    transformSVG(svg) {
      return this.cssAnimations.transform(svg, () => this.check());
    }
    recordFractionalFixed(plan) {
      if (!(plan === null || plan === void 0 ? void 0 : plan.size))
        return;
      plan.forEach((value2, element) => this.fractionalFixed.set(element, value2));
    }
    addClonedStyle(rule, owner, insetScrollbarShadow = false) {
      this.clonedStyles.push({ rule, owner, insetScrollbarShadow });
    }
    getClonedStyles(root) {
      const styles = this.clonedStyles.filter(({ owner }) => !owner || readDOMMethod(root, "matches")(owner) || readDOMMethod(root, "querySelector")(owner));
      return {
        text: styles.map(({ rule }) => rule).join("\n"),
        insetScrollbarShadow: styles.some((style) => style.insetScrollbarShadow)
      };
    }
    excludeSource(node) {
      this.excludedSources.add(node);
    }
    isExcludedSource(node) {
      let current = node;
      while (current) {
        if (this.excludedSources.has(current))
          return true;
        current = readDOMProperty(current, "parentNode") || readDOMProperty(current, "host") || null;
      }
      return false;
    }
    registerClone(copy, source) {
      this.cloneSources.set(copy, source);
      this.clonedSources.add(source);
    }
    getCloneSource(copy) {
      return this.cloneSources.get(copy);
    }
    hasClonedSource(source) {
      return this.clonedSources.has(source);
    }
    clearCloneSources() {
      this.cloneSources = /* @__PURE__ */ new WeakMap();
      this.clonedSources = /* @__PURE__ */ new WeakSet();
      this.excludedSources = /* @__PURE__ */ new WeakSet();
    }
    clearSnapshotResources() {
      this.cssAnimations.clear();
      this.fractionalFixed.clear();
      this.naturalSecondLayers = void 0;
      this.svgShapeGrid = void 0;
      this.svgShapePaint = false;
      this.clonedStyles = [];
      this.resources.clear();
    }
    constructor(options) {
      var _a, _b;
      this.options = options;
      this.cssAnimations = new CSSAnimationSnapshots();
      this.textStroke = {
        rules: /* @__PURE__ */ new WeakMap(),
        ancestors: /* @__PURE__ */ new WeakSet()
      };
      this.svgShapePaint = false;
      this.fractionalFixed = /* @__PURE__ */ new Map();
      this.controller = new AbortController();
      this.diagnostics = [];
      this.cloneSources = /* @__PURE__ */ new WeakMap();
      this.clonedSources = /* @__PURE__ */ new WeakSet();
      this.clonedStyles = [];
      this.excludedSources = /* @__PURE__ */ new WeakSet();
      this.inheritedStyles = /* @__PURE__ */ new WeakMap();
      this.cleanups = [];
      this.disposed = false;
      const names = /* @__PURE__ */ new Set();
      (_a = options.plugins) === null || _a === void 0 ? void 0 : _a.forEach(({ name }) => {
        if (!name || names.has(name)) {
          throw new Error(`Capture plugin names must be unique: "${name}"`);
        }
        names.add(name);
      });
      if (options.timeout != null && (!Number.isFinite(options.timeout) || options.timeout < 0)) {
        throw new Error("Capture timeout must be a finite, non-negative number");
      }
      if (options.cloneTimeSliceMs != null && (!Number.isFinite(options.cloneTimeSliceMs) || options.cloneTimeSliceMs < 0)) {
        throw new Error("cloneTimeSliceMs must be a finite, non-negative number");
      }
      if (options.stabilizationAttempts != null && (!Number.isInteger(options.stabilizationAttempts) || options.stabilizationAttempts < 1 || options.stabilizationAttempts > 10)) {
        throw new Error("stabilizationAttempts must be an integer from 1 to 10");
      }
      this.context = Object.freeze({ signal: this.controller.signal });
      this.resources = new ResourceLoader(options, this.context, (diagnostic) => this.warn(diagnostic));
      const signals = [options.signal, (_b = options.fetchRequestInit) === null || _b === void 0 ? void 0 : _b.signal];
      signals.forEach((signal) => {
        if (!signal)
          return;
        const abort = () => this.controller.abort(signal.reason);
        if (signal.aborted)
          abort();
        else {
          signal.addEventListener("abort", abort, { once: true });
          this.cleanups.push(() => signal.removeEventListener("abort", abort));
        }
      });
      tasks.set(options, this);
    }
    warn(diagnostic) {
      var _a, _b;
      this.diagnostics.push(diagnostic);
      (_b = (_a = this.options).onEvent) === null || _b === void 0 ? void 0 : _b.call(_a, Object.freeze({ type: "warning", diagnostic }));
    }
    check() {
      if (this.disposed)
        throw new Error("Capture has been disposed");
      if (this.controller.signal.aborted) {
        throw this.controller.signal.reason;
      }
    }
    getInheritedStyleValue(node, name) {
      let cached = this.inheritedStyles.get(node);
      if (!cached) {
        cached = {
          style: readDOMMethod(readDOMProperty(readDOMProperty(node, "ownerDocument"), "defaultView") || window, "getComputedStyle")(node),
          values: /* @__PURE__ */ new Map()
        };
        this.inheritedStyles.set(node, cached);
      }
      if (!cached.values.has(name)) {
        cached.values.set(name, readDOMMethod(cached.style, "getPropertyValue")(name));
      }
      return cached.values.get(name);
    }
    clearInheritedStyles() {
      this.inheritedStyles = /* @__PURE__ */ new WeakMap();
    }
    maybeYieldClone() {
      var _a;
      const slice = (_a = this.options.cloneTimeSliceMs) !== null && _a !== void 0 ? _a : 16;
      if (slice === 0)
        return void 0;
      const now = performance.now();
      if (this.cloneSliceStartedAt == null) {
        this.cloneSliceStartedAt = now;
        return void 0;
      }
      if (now - this.cloneSliceStartedAt < slice)
        return void 0;
      return new Promise((resolve) => {
        const channel2 = new MessageChannel();
        channel2.port1.onmessage = () => {
          channel2.port1.close();
          channel2.port2.close();
          resolve();
        };
        channel2.port2.postMessage(void 0);
      }).then(() => {
        this.check();
        this.cloneSliceStartedAt = performance.now();
      });
    }
    stage(stage) {
      var _a, _b;
      this.check();
      (_b = (_a = this.options).onEvent) === null || _b === void 0 ? void 0 : _b.call(_a, Object.freeze({ type: "stage", stage }));
      this.check();
    }
    output(output) {
      var _a, _b;
      this.check();
      (_b = (_a = this.options).onEvent) === null || _b === void 0 ? void 0 : _b.call(_a, Object.freeze({ type: "output", output: Object.freeze(output) }));
      this.check();
    }
    async run(operation) {
      this.check();
      const { signal } = this.controller;
      return new Promise((resolve, reject2) => {
        var _a;
        let timer;
        const clean = () => {
          if (timer != null)
            clearTimeout(timer);
          signal.removeEventListener("abort", abort);
        };
        const abort = () => {
          clean();
          reject2(signal.aborted ? signal.reason : new DOMException("Capture aborted", "AbortError"));
        };
        signal.addEventListener("abort", abort, { once: true });
        const timeout = (_a = this.options.timeout) !== null && _a !== void 0 ? _a : 3e4;
        if (timeout > 0) {
          timer = setTimeout(() => {
            this.controller.abort(new DOMException("Capture timed out", "TimeoutError"));
          }, timeout);
        }
        Promise.resolve().then(() => {
          this.check();
          return operation();
        }).then((value2) => {
          clean();
          if (signal.aborted)
            abort();
          else
            resolve(value2);
        }, (error) => {
          clean();
          reject2(error);
        });
      });
    }
    dispose() {
      if (this.disposed)
        return;
      this.disposed = true;
      this.clearSnapshotResources();
      this.controller.abort(new DOMException("Capture disposed", "AbortError"));
      this.cleanups.forEach((cleanup) => cleanup());
      this.cleanups = [];
      this.clearInheritedStyles();
      this.clearCloneSources();
    }
  };

  // node_modules/html-to-image/es/util.js
  function resolveUrl(url, baseUrl) {
    try {
      return new URL(url, baseUrl || readDOMProperty(document, "baseURI")).href;
    } catch (_a) {
      return url;
    }
  }
  var uuid = /* @__PURE__ */ (() => {
    let counter = 0;
    const random = () => (
      // eslint-disable-next-line no-bitwise
      `0000${(Math.random() * 36 ** 4 << 0).toString(36)}`.slice(-4)
    );
    return () => {
      counter += 1;
      return `u${random()}${counter}`;
    };
  })();
  function toArray(arrayLike) {
    return copyDOMCollection(arrayLike);
  }
  function getStyleProperties(style, selected) {
    return selected != null ? selected : toArray(style || readDOMMethod(window, "getComputedStyle")(readDOMProperty(document, "documentElement")));
  }
  function getNodeDimension(node, style, dimension, measureGutter, measureVideoBox) {
    const value2 = readDOMMethod(style, "getPropertyValue");
    const width = dimension === "width";
    const edge = (name) => parseFloat(value2(name) || "0");
    const start = edge(width ? "border-left-width" : "border-top-width");
    const end = edge(width ? "border-right-width" : "border-bottom-width");
    if (measureVideoBox) {
      const length = value2(dimension);
      if (length.endsWith("px")) {
        const size = parseFloat(length);
        const box = value2("box-sizing") === "border-box" ? size : size + edge(width ? "padding-left" : "padding-top") + edge(width ? "padding-right" : "padding-bottom") + start + end;
        if (Number.isFinite(box))
          return box;
      }
    }
    const client = readDOMProperty(node, width ? "clientWidth" : "clientHeight");
    const clientBox = client + start + end;
    if (!measureGutter)
      return clientBox;
    const overflow = value2(width ? "overflow-y" : "overflow-x");
    if (overflow !== "auto" && overflow !== "scroll" && !(overflow === "hidden" && value2("scrollbar-gutter").includes("stable"))) {
      return clientBox;
    }
    const offset = readDOMProperty(node, width ? "offsetWidth" : "offsetHeight");
    return offset - client > Math.ceil(start + end) ? offset : clientBox;
  }
  function getImageSize(targetNode, options = {}) {
    const { width, height } = options;
    if (width != null && height != null)
      return { width, height, legacyVideoViewport: void 0 };
    const owner = readDOMProperty(targetNode, "ownerDocument");
    const view = readDOMProperty(owner, "defaultView") || window;
    const style = readDOMMethod(view, "getComputedStyle")(targetNode);
    const html5 = readDOMProperty(targetNode, "namespaceURI") === "http://www.w3.org/1999/xhtml";
    const measureVideoBox = html5 && readDOMProperty(targetNode, "localName") === "video" && readDOMProperty(readDOMMethod(targetNode, "getClientRects")(), "length") > 0;
    const measureGutter = html5 && targetNode !== readDOMProperty(owner, "documentElement") && targetNode !== readDOMProperty(owner, "body") && readDOMMethod(style, "getPropertyValue")("display") !== "inline";
    const measure = (axis, precise = measureVideoBox) => getNodeDimension(targetNode, style, axis, measureGutter, precise);
    const size = {
      width: width !== null && width !== void 0 ? width : measure("width"),
      height: height !== null && height !== void 0 ? height : measure("height")
    };
    const legacyVideoViewport = measureVideoBox && width == null && height == null && options.canvasWidth == null && options.canvasHeight == null && !(Number.isInteger(size.width) && Number.isInteger(size.height)) ? { width: measure("width", false), height: measure("height", false) } : void 0;
    return Object.assign(Object.assign({}, size), { legacyVideoViewport });
  }
  function getPixelRatio() {
    let ratio;
    let FINAL_PROCESS;
    try {
      FINAL_PROCESS = process;
    } catch (e) {
    }
    const val = FINAL_PROCESS && FINAL_PROCESS.env ? FINAL_PROCESS.env.devicePixelRatio : null;
    if (val) {
      ratio = parseInt(val, 10);
      if (Number.isNaN(ratio)) {
        ratio = 1;
      }
    }
    return ratio || readDOMProperty(window, "devicePixelRatio") || 1;
  }
  var canvasDimensionLimit = 16384;
  function exceedsCanvasDimensions(width, height) {
    return width > canvasDimensionLimit || height > canvasDimensionLimit;
  }
  function scaleShortCanvasAxis(size, longSide) {
    return size === 0 ? 0 : Math.max(1, size * (canvasDimensionLimit / longSide));
  }
  function checkCanvasDimensions(canvas) {
    const width = readDOMProperty(canvas, "width");
    const height = readDOMProperty(canvas, "height");
    if (width > canvasDimensionLimit && width > height) {
      writeDOMProperty(canvas, "height", scaleShortCanvasAxis(height, width));
      writeDOMProperty(canvas, "width", canvasDimensionLimit);
    } else if (height > canvasDimensionLimit) {
      writeDOMProperty(canvas, "width", scaleShortCanvasAxis(width, height));
      writeDOMProperty(canvas, "height", canvasDimensionLimit);
    }
  }
  function canvasToBlob(canvas, options = {}) {
    if (readDOMProperty(canvas, "toBlob")) {
      return new Promise((resolve) => {
        var _a;
        readDOMMethod(canvas, "toBlob")(resolve, options.type ? options.type : "image/png", (_a = options.quality) !== null && _a !== void 0 ? _a : 1);
      });
    }
    return new Promise((resolve) => {
      var _a;
      const binaryString = readDOMMethod(window, "atob")(readDOMMethod(canvas, "toDataURL")(options.type ? options.type : void 0, (_a = options.quality) !== null && _a !== void 0 ? _a : void 0).split(",")[1]);
      const len = binaryString.length;
      const binaryArray = new Uint8Array(len);
      for (let i = 0; i < len; i += 1) {
        binaryArray[i] = binaryString.charCodeAt(i);
      }
      resolve(new Blob([binaryArray], {
        type: options.type ? options.type : "image/png"
      }));
    });
  }
  function createImage(url, options, image, originalSource) {
    return new Promise((resolve, reject2) => {
      var _a, _b;
      const img = image || new Image();
      const signal = ((_a = getTask(options)) === null || _a === void 0 ? void 0 : _a.context.signal) || options.signal;
      let timer;
      const clean = () => {
        if (timer != null)
          clearTimeout(timer);
        writeDOMProperty(img, "onload", null);
        writeDOMProperty(img, "onerror", null);
        signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", abort);
      };
      const fail = (error) => {
        clean();
        writeDOMProperty(img, "src", "");
        reject2(error);
      };
      const abort = () => fail((signal === null || signal === void 0 ? void 0 : signal.aborted) ? signal.reason : new DOMException("Image load aborted", "AbortError"));
      if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
        abort();
        return;
      }
      signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", abort, { once: true });
      const timeout = (_b = options.timeout) !== null && _b !== void 0 ? _b : 3e4;
      if (timeout > 0)
        timer = setTimeout(() => fail(new DOMException("Image load timed out", "TimeoutError")), timeout);
      writeDOMProperty(img, "onload", () => {
        Promise.resolve().then(() => typeof readDOMProperty(img, "decode") === "function" ? readDOMMethod(img, "decode")() : void 0).catch(() => {
          if (!readDOMProperty(img, "naturalWidth"))
            throw new Error("Image could not be decoded");
        }).then(() => {
          clean();
          resolve(img);
        }, fail);
      });
      let fallback = originalSource;
      writeDOMProperty(img, "onerror", () => {
        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
          return abort();
        if (fallback === void 0)
          return fail(new Error("Image could not be loaded"));
        const source = fallback;
        fallback = void 0;
        try {
          writeDOMProperty(img, "src", source);
        } catch (error) {
          fail(error);
        }
      });
      writeDOMProperty(img, "crossOrigin", "anonymous");
      writeDOMProperty(img, "decoding", "sync");
      writeDOMProperty(img, "src", url);
    });
  }
  async function svgToDataURL(svg, transform) {
    return Promise.resolve().then(() => new XMLSerializer().serializeToString((transform === null || transform === void 0 ? void 0 : transform(svg)) || svg)).then((xml) => (
      // eslint-disable-next-line no-control-regex
      xml.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    )).then(encodeURIComponent).then((html5) => `data:image/svg+xml;charset=utf-8,${html5}`);
  }
  function preserveInlineInsetOrder(svg) {
    const inset = /^(?:top|right|bottom|left|inset(?:-(?:block|inline)(?:-(?:start|end))?)?)$/;
    const owner = readDOMProperty(svg, "ownerDocument");
    const probe = readDOMMethod(owner, "createElementNS")("http://www.w3.org/1999/xhtml", "div").style;
    const nodes = readDOMMethod(svg, "querySelectorAll")('[style*="inset-" i]');
    copyDOMCollection(nodes).forEach((node) => {
      const element = node;
      const style = readDOMProperty(element, "style");
      if (!style)
        return;
      const getValue = readDOMMethod(style, "getPropertyValue");
      if (getValue("inset") === "auto" && getValue("inset-block") === "auto" && getValue("inset-inline") === "auto")
        return;
      const properties2 = copyDOMCollection(style);
      const insets = properties2.filter((name) => inset.test(name));
      if (!insets.some((name) => name.startsWith("inset-")) || !insets.some((name) => !name.startsWith("inset-")))
        return;
      const text = readDOMMethod(element, "getAttribute")("style") || "";
      probe.cssText = text;
      const replay = copyDOMCollection(probe).filter((name) => inset.test(name));
      if (insets.join() === replay.join())
        return;
      const reset = properties2.includes("all");
      const declarations = (reset ? properties2 : insets).map((name) => {
        const priority = readDOMMethod(style, "getPropertyPriority")(name);
        return `${CSS.escape(name)}:${getValue(name)}${priority ? " !important" : ""};`;
      }).join("");
      readDOMMethod(element, "setAttribute")("style", reset ? declarations : `${serializeStyle(style, text)};${declarations}`);
    });
  }
  async function nodeToDataURL(node, width, height, ownerDocument = readDOMProperty(node, "ownerDocument"), clonedStyles = "", transform, preserveInsetOrder = false, sharePathStyles = false) {
    const xmlns = "http://www.w3.org/2000/svg";
    const svg = readDOMMethod(ownerDocument, "createElementNS")(xmlns, "svg");
    const foreignObject = readDOMMethod(ownerDocument, "createElementNS")(xmlns, "foreignObject");
    readDOMMethod(svg, "setAttribute")("width", `${width}`);
    readDOMMethod(svg, "setAttribute")("height", `${height}`);
    readDOMMethod(svg, "setAttribute")("viewBox", `0 0 ${width} ${height}`);
    readDOMMethod(foreignObject, "setAttribute")("width", "100%");
    readDOMMethod(foreignObject, "setAttribute")("height", "100%");
    readDOMMethod(foreignObject, "setAttribute")("x", "0");
    readDOMMethod(foreignObject, "setAttribute")("y", "0");
    readDOMMethod(foreignObject, "setAttribute")("externalResourcesRequired", "true");
    if (clonedStyles) {
      const style = readDOMMethod(ownerDocument, "createElementNS")(xmlns, "style");
      writeDOMProperty(style, "textContent", `@layer ${uuid()} { ${clonedStyles} }`);
      readDOMMethod(svg, "append")(style);
    }
    readDOMMethod(svg, "appendChild")(foreignObject);
    readDOMMethod(foreignObject, "appendChild")(node);
    return svgToDataURL(svg, (input) => {
      const snapshot = (transform === null || transform === void 0 ? void 0 : transform(input)) || input;
      if (preserveInsetOrder)
        preserveInlineInsetOrder(snapshot);
      preserveStyleAttributes(snapshot);
      if (sharePathStyles)
        shareSVGPathStyles(snapshot, uuid);
      return snapshot;
    });
  }
  var isInstanceOfElement = (node, instance) => {
    if (node instanceof instance)
      return true;
    const nodePrototype = Object.getPrototypeOf(node);
    if (nodePrototype === null)
      return false;
    return readDOMProperty(readDOMProperty(nodePrototype, "constructor"), "name") === instance.name || isInstanceOfElement(nodePrototype, instance);
  };

  // node_modules/html-to-image/es/clone-pseudos.js
  var generatedPseudoStyles = /* @__PURE__ */ new WeakMap();
  function isUnchangedPseudoStyle(element) {
    return generatedPseudoStyles.get(element) === readDOMProperty(element, "textContent");
  }
  function formatCSSText(style) {
    const content = readDOMMethod(style, "getPropertyValue")("content");
    return `${readDOMProperty(style, "cssText")} content: '${content.replace(/'|"/g, "")}';`;
  }
  function formatCSSProperties(style, selected) {
    return getStyleProperties(style, selected).map((name) => {
      const value2 = readDOMMethod(style, "getPropertyValue")(name);
      const priority = readDOMMethod(style, "getPropertyPriority")(name);
      return `${name}: ${value2}${priority ? " !important" : ""};`;
    }).join(" ");
  }
  function getPseudoElementStyle(className, pseudo, style, selected) {
    const selector3 = `.${className}:${pseudo}`;
    const cssText = readDOMProperty(style, "cssText") && selected == null ? formatCSSText(style) : formatCSSProperties(style, selected);
    return readDOMMethod(document, "createTextNode")(`${selector3}{${cssText}}`);
  }
  function clonePseudoElement(nativeNode, clonedNode, pseudo, selected, options) {
    var _a;
    const style = readDOMMethod(readDOMProperty(readDOMProperty(nativeNode, "ownerDocument"), "defaultView") || window, "getComputedStyle")(nativeNode, pseudo);
    const animationState = options && ((_a = getTask(options)) === null || _a === void 0 ? void 0 : _a.cssAnimations);
    const animationPseudo = pseudo === ":before" ? "::before" : "::after";
    animationState === null || animationState === void 0 ? void 0 : animationState.observe(nativeNode, clonedNode, style, selected, animationPseudo);
    const content = readDOMMethod(style, "getPropertyValue")("content");
    if (content === "" || content === "none") {
      return;
    }
    const className = uuid();
    try {
      writeDOMProperty(clonedNode, "className", `${readDOMProperty(clonedNode, "className")} ${className}`);
    } catch (err) {
      return;
    }
    const styleElement = readDOMMethod(document, "createElement")("style");
    readDOMMethod(styleElement, "appendChild")(getPseudoElementStyle(className, pseudo, style, selected));
    generatedPseudoStyles.set(styleElement, readDOMProperty(styleElement, "textContent"));
    readDOMMethod(clonedNode, "appendChild")(styleElement);
    animationState === null || animationState === void 0 ? void 0 : animationState.rememberPseudo(clonedNode, animationPseudo, styleElement, `.${className}:${pseudo}`);
  }
  function clonePseudoElements(nativeNode, clonedNode, selected, options) {
    clonePseudoElement(nativeNode, clonedNode, ":before", selected, options);
    clonePseudoElement(nativeNode, clonedNode, ":after", selected, options);
  }
  function sharePseudoStyles(root) {
    const styles = copyDOMCollection(readDOMMethod(root, "querySelectorAll")("style,link"));
    if (styles.length < 2 || styles.some((style) => !isUnchangedPseudoStyle(style)))
      return;
    const groups = /* @__PURE__ */ new Map();
    styles.forEach((style) => {
      const text = readDOMProperty(style, "textContent");
      const brace = text.indexOf("{");
      const declarations = text.slice(brace);
      const member = { selector: text.slice(0, brace), style };
      const group = groups.get(declarations);
      if (group)
        group.push(member);
      else
        groups.set(declarations, [member]);
    });
    groups.forEach((group, declarations) => {
      if (group.length < 2 || /[{}@\\]|(?:url|src|image(?:-set)?|var|attr|env)\s*\(/i.test(declarations.slice(1, -1)))
        return;
      const selectors = group.map(({ selector: selector3 }) => selector3).join(",");
      group.forEach(({ style }, index) => {
        const text = index === 0 ? selectors + declarations : "/**/";
        writeDOMProperty(style, "textContent", text);
        generatedPseudoStyles.set(style, text);
      });
    });
  }

  // node_modules/html-to-image/es/mimes.js
  var WOFF = "application/font-woff";
  var JPEG = "image/jpeg";
  var mimes = {
    woff: WOFF,
    woff2: WOFF,
    ttf: "application/font-truetype",
    eot: "application/vnd.ms-fontobject",
    png: "image/png",
    jpg: JPEG,
    jpeg: JPEG,
    gif: "image/gif",
    tiff: "image/tiff",
    svg: "image/svg+xml",
    webp: "image/webp"
  };
  function getExtension(url) {
    const match = /\.([^./]*?)$/g.exec(url);
    return match ? match[1] : "";
  }
  function getMimeType(url) {
    const extension = getExtension(url).toLowerCase();
    return mimes[extension] || "";
  }

  // node_modules/html-to-image/es/dataurl.js
  function isDataUrl(url) {
    return /^data:/i.test(url);
  }
  function makeDataUrl(content, mimeType) {
    return `data:${mimeType};base64,${content}`;
  }
  function getResourceLoader(options) {
    var _a;
    return ((_a = getTask(options)) === null || _a === void 0 ? void 0 : _a.resources) || new ResourceLoader(options, {
      signal: options.signal || new AbortController().signal
    });
  }
  async function resourceToDataURL(resourceUrl, contentType, options, kind = "image", missing = "omit") {
    var _a;
    const loader = getResourceLoader(options);
    try {
      const blob = await loader.load(resourceUrl, kind, contentType);
      return await blobToDataURL(blob.type || !contentType ? blob : blob.slice(0, blob.size, contentType));
    } catch (error) {
      const signal = ((_a = getTask(options)) === null || _a === void 0 ? void 0 : _a.context.signal) || options.signal;
      if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        throw signal.reason;
      if (error instanceof ResourceResolverError)
        throw error;
      const placeholder = options.imagePlaceholder || "";
      const diagnostic = loader.reportFailure(resourceUrl, kind, error, placeholder ? "placeholder" : missing);
      if (!placeholder && missing === "reject")
        throw Object.assign(new Error("Image could not be loaded"), {
          diagnostic,
          cause: error
        });
      return placeholder;
    }
  }

  // node_modules/html-to-image/es/svg-style-imports.js
  function rewriteSVGStyleURLs(text, resolve, preserveTokenSyntax = false) {
    text = text.split("\0").join("\uFFFD");
    let result = "";
    let start = 0;
    const quotedEnd = (index) => {
      const quote = text[index++];
      let closed = false;
      while (index < text.length) {
        if (text[index] === "\\")
          index += text[index + 1] === "\r" && text[index + 2] === "\n" ? 3 : 2;
        else if (/[\r\n\f]/.test(text[index]))
          break;
        else if (text[index++] === quote) {
          closed = true;
          break;
        }
      }
      return { end: Math.min(index, text.length), closed };
    };
    for (let index = 0; index < text.length; ) {
      if (text.slice(index, index + 2) === "/*") {
        const end = text.indexOf("*/", index + 2);
        index = end < 0 ? text.length : end + 2;
      } else if (text[index] === '"' || text[index] === "'") {
        index = quotedEnd(index).end;
      } else if (text.slice(index, index + 4).toLowerCase() === "url(" && (index === 0 || !/[\w\\\u0080-\uffff-]/.test(text[index - 1]))) {
        let cursor = index + 4;
        while (/[ \t\r\n\f]/.test(text[cursor] || "") && cursor < text.length)
          cursor++;
        const quoted = text[cursor] === '"' || text[cursor] === "'";
        const valueStart = cursor + (quoted ? 1 : 0);
        let valueEnd;
        let valid = true;
        if (quoted) {
          const end = quotedEnd(cursor);
          cursor = end.end;
          valid = end.closed;
          valueEnd = cursor - 1;
          while (/[ \t\r\n\f]/.test(text[cursor] || "") && cursor < text.length)
            cursor++;
        } else {
          while (cursor < text.length && text[cursor] !== ")") {
            const char = text[cursor];
            if (char === "\\") {
              const escape = /^\\(?:[0-9a-f]{1,6}(?:\r\n|[ \t\r\n\f])?|[^\r\n\f])/i.exec(text.slice(cursor));
              if (!escape)
                valid = false;
              cursor += (escape === null || escape === void 0 ? void 0 : escape[0].length) || 1;
            } else if (/[ \t\r\n\f]/.test(char)) {
              while (/[ \t\r\n\f]/.test(text[cursor] || "") && cursor < text.length)
                cursor++;
              if (text[cursor] !== ")")
                valid = false;
            } else {
              if (/["'(]/.test(char) || char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127)
                valid = false;
              cursor++;
            }
          }
          valueEnd = cursor;
        }
        if (!valid && text[cursor] === ")") {
          index = cursor + 1;
          continue;
        }
        if (text[cursor] === ")" && valid) {
          const raw = quoted ? text.slice(valueStart, valueEnd) : text.slice(valueStart, valueEnd).replace(/^[ \t\r\n\f]+|[ \t\r\n\f]+$/g, "");
          const value2 = raw.replace(/\\(?:([0-9a-f]{1,6})(?:\r\n|[ \t\r\n\f])?|(\r\n|[\r\n\f])|([\s\S]))/gi, (match, hex, newline, char) => {
            if (hex) {
              const point = parseInt(hex, 16);
              return String.fromCodePoint(!point || point > 1114111 || point >= 55296 && point <= 57343 ? 65533 : point);
            }
            return newline ? "" : char;
          });
          const replacement = resolve(value2);
          if (replacement !== void 0) {
            if (preserveTokenSyntax && !/[\\()\s'"]/.test(replacement)) {
              result += text.slice(start, valueStart) + replacement + text.slice(valueStart + raw.length, cursor + 1);
            } else {
              result += text.slice(start, index) + `url(${JSON.stringify(replacement)})`;
            }
            start = cursor + 1;
          }
          index = cursor + 1;
        } else
          index++;
      } else
        index++;
    }
    return result + text.slice(start);
  }
  async function rewriteSVGStyleURLsAsync(text, resolve) {
    const values2 = [];
    rewriteSVGStyleURLs(text, (value2) => {
      values2.push(value2);
      return void 0;
    });
    const replacements = [];
    for (let index2 = 0; index2 < values2.length; index2 += 1) {
      replacements.push(await resolve(values2[index2]));
    }
    let index = 0;
    return rewriteSVGStyleURLs(text, () => replacements[index++]);
  }
  function ruleHead(text) {
    let quote = "";
    let parentheses = 0;
    let brackets = 0;
    for (let index = 0; index < text.length; index++) {
      const char = text[index];
      if (char === "\\")
        index++;
      else if (quote) {
        if (char === quote)
          quote = "";
      } else if (char === '"' || char === "'")
        quote = char;
      else if (char === "(")
        parentheses++;
      else if (char === ")")
        parentheses--;
      else if (char === "[")
        brackets++;
      else if (char === "]")
        brackets--;
      else if (char === "{" && !parentheses && !brackets)
        return text.slice(0, index);
    }
    return text;
  }
  async function decodeCSS(blob, metadata, environment) {
    const bytes = new Uint8Array(await blob.arrayBuffer());
    const decoder = (label) => {
      if (!label)
        return void 0;
      try {
        return new TextDecoder(label);
      } catch (_a) {
        return void 0;
      }
    };
    let encoding;
    if (bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191)
      encoding = new TextDecoder("utf-8");
    else if (bytes[0] === 255 && bytes[1] === 254)
      encoding = new TextDecoder("utf-16le");
    else if (bytes[0] === 254 && bytes[1] === 255)
      encoding = new TextDecoder("utf-16be");
    const charset = /;\s*charset\s*=\s*(?:"([^"]*)"|'([^']*)'|([^;\s]*))/i.exec(metadata);
    encoding || (encoding = decoder(charset && (charset[1] || charset[2] || charset[3]) || void 0));
    if (!encoding) {
      const prefix = Array.from(bytes.slice(0, 1024), (byte) => String.fromCharCode(byte)).join("");
      const declared = /^@charset "([^"]*)";/.exec(prefix);
      encoding = decoder(declared === null || declared === void 0 ? void 0 : declared[1]);
      if ((encoding === null || encoding === void 0 ? void 0 : encoding.encoding) === "utf-16be" || (encoding === null || encoding === void 0 ? void 0 : encoding.encoding) === "utf-16le")
        encoding = new TextDecoder("utf-8");
    }
    encoding || (encoding = decoder(environment) || new TextDecoder("utf-8"));
    return { text: encoding.decode(bytes), encoding: encoding.encoding };
  }
  function createInertStyleParser(document2) {
    const parserDocument = readDOMMethod(readDOMProperty(document2, "implementation"), "createHTMLDocument")();
    return (css) => {
      const style = readDOMMethod(parserDocument, "createElement")("style");
      writeDOMProperty(style, "textContent", css);
      readDOMMethod(readDOMProperty(parserDocument, "head"), "append")(style);
      return style;
    };
  }
  async function prepareSVGFileStyle(text, document2, policy, load, check, report) {
    const parse3 = createInertStyleParser(document2);
    const view = readDOMProperty(document2, "defaultView") || window;
    const active = /* @__PURE__ */ new Set();
    const resolveURLs = (css, base) => rewriteSVGStyleURLs(css, (value2) => {
      if (value2.startsWith("#"))
        return void 0;
      try {
        return new URL(value2, base).href;
      } catch (_a) {
        return "about:invalid";
      }
    });
    const visit = async (rules, layers, base, encoding = readDOMProperty(document2, "characterSet")) => {
      const result = [];
      for (let index = 0; index < readDOMProperty(rules, "length"); index++) {
        await check();
        const rule = readDOMProperty(rules, index);
        if (readDOMProperty(rule, "type") === CSSRule.IMPORT_RULE) {
          const imported = rule;
          if (!policy.dataImports || !/^data:/i.test(readDOMProperty(imported, "href")))
            continue;
          const media = readDOMProperty(readDOMProperty(imported, "media"), "mediaText");
          if (media && !readDOMProperty(readDOMMethod(view, "matchMedia")(media), "matches"))
            continue;
          const supports = readDOMProperty(imported, "supportsText");
          if (supports && !readDOMProperty(view, "CSS").supports(`(${supports})`))
            continue;
          const layer = readDOMProperty(imported, "layerName");
          if (layer != null && policy.importLayers === "none")
            continue;
          const url = new URL(readDOMProperty(imported, "href"));
          url.hash = "";
          if (active.has(url.href))
            continue;
          active.add(url.href);
          try {
            const blob = await load(url.href);
            const metadata = blob.type || url.href.slice(5).split(",")[0];
            const mime = metadata.split(";")[0].trim().toLowerCase();
            if (mime !== "text/css")
              continue;
            const decoded = await decodeCSS(blob, metadata, encoding);
            const parser2 = parse3(decoded.text);
            try {
              let css = await visit(readDOMProperty(readDOMProperty(parser2, "sheet"), "cssRules"), policy.fileLayers, url.href, decoded.encoding);
              if (layer != null && policy.importLayers === "ordered")
                css = `@layer ${layer}{${css}}`;
              if (supports)
                css = `@supports (${supports}){${css}}`;
              if (media && media !== "all")
                css = `@media ${media}{${css}}`;
              result.push(css);
            } finally {
              readDOMMethod(parser2, "remove")();
            }
          } catch (error) {
            report(url.href, error);
          } finally {
            active.delete(url.href);
          }
        } else if (readDOMProperty(rule, "type") === CSSRule.STYLE_RULE) {
          result.push(base ? resolveURLs(readDOMProperty(rule, "cssText"), base) : readDOMProperty(rule, "cssText"));
        } else if (/^@layer\b/i.test(readDOMProperty(rule, "cssText"))) {
          if (layers === "none")
            continue;
          if (hasDOMProperty("cssRules", rule)) {
            const css = await visit(readDOMProperty(rule, "cssRules"), layers, base, encoding);
            result.push(layers === "flat" ? css : `${ruleHead(readDOMProperty(rule, "cssText"))}{${css}}`);
          } else if (layers === "ordered")
            result.push(readDOMProperty(rule, "cssText"));
        } else if (hasDOMProperty("cssRules", rule)) {
          const css = await visit(readDOMProperty(rule, "cssRules"), layers, base, encoding);
          result.push(`${ruleHead(readDOMProperty(rule, "cssText"))}{${css}}`);
        } else
          result.push(base ? resolveURLs(readDOMProperty(rule, "cssText"), base) : readDOMProperty(rule, "cssText"));
      }
      return result.join("\n");
    };
    const parser = parse3(text);
    try {
      return await visit(readDOMProperty(readDOMProperty(parser, "sheet"), "cssRules"), policy.fileLayers);
    } finally {
      readDOMMethod(parser, "remove")();
    }
  }

  // node_modules/html-to-image/es/embed-resources.js
  var URL_WITH_FORMAT_REGEX = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g;
  var FONT_SRC_REGEX = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
  function parseURLs(cssText) {
    const urls = [];
    rewriteSVGStyleURLs(cssText, (url) => {
      const target = url.trim();
      if (target && !isDataUrl(target) && !target.startsWith("#"))
        urls.push(url);
      return void 0;
    });
    return urls;
  }
  async function embed(cssText, resourceURL, baseURL, options, getContentFromUrl, kind = "image") {
    const resolvedURL = baseURL ? resolveUrl(resourceURL, baseURL) : resourceURL;
    const contentType = getMimeType(resourceURL);
    let dataURL;
    if (getContentFromUrl) {
      const content = await getContentFromUrl(resolvedURL);
      dataURL = makeDataUrl(content, contentType);
    } else {
      dataURL = await resourceToDataURL(resolvedURL, contentType, options, kind);
    }
    return rewriteSVGStyleURLs(cssText, (url) => url === resourceURL ? dataURL : void 0, true);
  }
  function filterPreferredFontFormat(str, { preferredFontFormat }) {
    return !preferredFontFormat ? str : str.replace(FONT_SRC_REGEX, (match) => {
      const preferred = Array.from(match.matchAll(URL_WITH_FORMAT_REGEX)).find(([, , format]) => format === preferredFontFormat);
      return preferred ? `src: ${preferred[0]};` : "";
    });
  }
  function shouldEmbed(url) {
    return /url\(/i.test(url);
  }
  async function embedResources(cssText, baseUrl, options, kind = "image") {
    if (!shouldEmbed(cssText)) {
      return cssText;
    }
    const filteredCSSText = filterPreferredFontFormat(cssText, options);
    const urls = parseURLs(filteredCSSText);
    return urls.reduce((deferred, url) => deferred.then((css) => embed(css, url, baseUrl, options, void 0, kind)), Promise.resolve(filteredCSSText));
  }

  // node_modules/html-to-image/es/embed-webfonts.js
  var documentFontNames = /* @__PURE__ */ new WeakMap();
  function fontFamilies(value2) {
    const result = [];
    let quote = "";
    let start = 0;
    for (let i = 0; i < value2.length; i += 1) {
      const char = value2[i];
      if (char === "\\")
        i += 1;
      else if (quote) {
        if (char === quote)
          quote = "";
      } else if (char === '"' || char === "'")
        quote = char;
      else if (char === ",") {
        result.push(value2.slice(start, i).trim());
        start = i + 1;
      }
    }
    result.push(value2.slice(start).trim());
    return result.filter(Boolean);
  }
  function normalizeFontFamily(font) {
    const raw = font.trim();
    const name = /^(["']).*\1$/.test(raw) ? raw.slice(1, -1) : raw.replace(/\s+/g, " ");
    return name.replace(/\\([0-9a-f]{1,6}\s?|[\s\S])/gi, (_, escaped) => {
      const code = /^[0-9a-f]/i.test(escaped) ? parseInt(escaped, 16) : void 0;
      if (code === void 0)
        return escaped;
      return String.fromCodePoint(code > 0 && code <= 1114111 ? code : 65533);
    }).toLowerCase();
  }
  function scopedFontName(document2, family2) {
    let id = documentFontNames.get(document2);
    if (!id) {
      id = uuid();
      documentFontNames.set(document2, id);
    }
    const encoded = Array.from(family2, (char) => char.codePointAt(0).toString(16)).join("-");
    return `hti-font-${id}-${encoded}`;
  }
  function collectFontScopes(node, source, options) {
    const scopes = /* @__PURE__ */ new Map();
    const task = getTask(options);
    const addUsed = (scope, value2) => {
      fontFamilies(value2).forEach((family2) => scope.used.add(normalizeFontFamily(family2)));
    };
    const visitStyleRules = (scope, rules) => {
      copyDOMCollection(rules).forEach((rule) => {
        if (readDOMProperty(rule, "type") === CSSRule.STYLE_RULE) {
          addUsed(scope, readDOMMethod(readDOMProperty(rule, "style"), "getPropertyValue")("font-family"));
        } else if (hasDOMProperty("cssRules", rule)) {
          visitStyleRules(scope, readDOMProperty(rule, "cssRules"));
        }
      });
    };
    const visit = (element, inherited) => {
      var _a;
      const original = (task === null || task === void 0 ? void 0 : task.getCloneSource(element)) || (readDOMProperty(readDOMProperty(element, "ownerDocument"), "defaultView") ? element : inherited);
      const document2 = readDOMProperty(original, "ownerDocument");
      let scope = scopes.get(document2);
      if (!scope) {
        scope = {
          source: original,
          nodes: [],
          styles: [],
          used: /* @__PURE__ */ new Set(),
          names: /* @__PURE__ */ new Map()
        };
        scopes.set(document2, scope);
      }
      scope.nodes.push(element);
      const inline2 = (_a = readOptionalDOMMethod(readDOMProperty(element, "style"), "getPropertyValue")) === null || _a === void 0 ? void 0 : _a("font-family");
      const family2 = inline2 || readDOMMethod(readDOMMethod(readDOMProperty(readDOMProperty(element, "ownerDocument"), "defaultView") || window, "getComputedStyle")(element), "getPropertyValue")("font-family");
      addUsed(scope, family2);
      if (readDOMProperty(element, "tagName").toLowerCase() === "style") {
        const sheet = new CSSStyleSheet();
        readDOMMethod(sheet, "replaceSync")(readDOMProperty(element, "textContent") || "");
        scope.styles.push({
          node: element,
          sheet,
          baseURL: readDOMProperty(original, "baseURI")
        });
        visitStyleRules(scope, readDOMProperty(sheet, "cssRules"));
      }
      copyDOMCollection(readDOMProperty(element, "children")).forEach((child) => visit(child, original));
      if (readDOMProperty(element, "shadowRoot")) {
        copyDOMCollection(readDOMProperty(readDOMProperty(element, "shadowRoot"), "children")).forEach((child) => visit(child, original));
      }
      if (isInstanceOfElement(element, HTMLIFrameElement)) {
        let body = null;
        try {
          body = readOptionalDOMProperty(readDOMProperty(element, "contentDocument"), "body") || null;
        } catch (_b) {
        }
        if (body)
          visit(body, body);
      }
    };
    visit(node, source);
    return Array.from(scopes.values());
  }
  async function collectFontRules(node, options, extra) {
    const ownerDocument = readDOMProperty(node, "ownerDocument");
    const view = readDOMProperty(ownerDocument, "defaultView");
    const loader = getResourceLoader(options);
    const rules = [];
    const visited = /* @__PURE__ */ new Set();
    const fetched = /* @__PURE__ */ new Set();
    let parseStyle;
    let filterFailure;
    const includeStylesheet = (href) => {
      var _a;
      if (!options.stylesheetFilter)
        return true;
      (_a = getTask(options)) === null || _a === void 0 ? void 0 : _a.check();
      try {
        return options.stylesheetFilter({ href }) !== false;
      } catch (cause) {
        filterFailure = { cause };
        throw cause;
      }
    };
    const matchesMedia = (media) => {
      if (!view || !media)
        return true;
      try {
        const query = typeof media === "string" ? media : readDOMProperty(media, "mediaText");
        return !query || readDOMProperty(readDOMMethod(view, "matchMedia")(query), "matches");
      } catch (_a) {
        return true;
      }
    };
    const supportsCondition = (condition) => {
      if (!view || !condition)
        return true;
      try {
        return readDOMMethod(readDOMProperty(view, "CSS"), "supports")(condition);
      } catch (_a) {
        return true;
      }
    };
    const report = (url, error) => {
      var _a;
      (_a = getTask(options)) === null || _a === void 0 ? void 0 : _a.check();
      if (filterFailure && Object.is(filterFailure.cause, error) || error instanceof Error && error.name === "ResourceResolverError")
        throw error;
      loader.reportFailure(url, "stylesheet", error, "omit");
    };
    const visitRules = async (items, baseURL, inert = false) => {
      var _a;
      for (let i = 0; i < readDOMProperty(items, "length"); i += 1) {
        (_a = getTask(options)) === null || _a === void 0 ? void 0 : _a.check();
        const rule = readDOMProperty(items, i);
        const type = readDOMProperty(rule, "type");
        if (type === CSSRule.FONT_FACE_RULE) {
          const style = readDOMProperty(rule, "style");
          if (readDOMMethod(style, "getPropertyValue")("src")) {
            rules.push({
              cssText: readDOMProperty(rule, "cssText"),
              family: normalizeFontFamily(readDOMMethod(style, "getPropertyValue")("font-family")),
              baseURL
            });
          }
        } else if (type === CSSRule.IMPORT_RULE) {
          const imported = rule;
          if (!matchesMedia(readDOMProperty(imported, "media")) || !supportsCondition(readDOMProperty(imported, "supportsText")))
            continue;
          const sheet = !inert && readDOMProperty(imported, "styleSheet");
          if (sheet) {
            await visitSheet(sheet, baseURL);
          } else {
            const url = new URL(readDOMProperty(imported, "href"), baseURL).href;
            if (includeStylesheet(url)) {
              await visitRemote(url);
            }
          }
        } else if (hasDOMProperty("cssRules", rule)) {
          if (type === CSSRule.MEDIA_RULE && !matchesMedia(readDOMProperty(rule, "media")) || type === CSSRule.SUPPORTS_RULE && !supportsCondition(readDOMProperty(rule, "conditionText")))
            continue;
          await visitRules(readDOMProperty(rule, "cssRules"), baseURL, inert);
        }
      }
    };
    const visitRemote = async (url) => {
      var _a;
      if (fetched.has(url))
        return;
      fetched.add(url);
      try {
        const css = await (await loader.load(url, "stylesheet")).text();
        (_a = getTask(options)) === null || _a === void 0 ? void 0 : _a.check();
        const responseURL = loader.responseURL(url, "stylesheet");
        if (responseURL !== url && !includeStylesheet(responseURL))
          return;
        parseStyle || (parseStyle = createInertStyleParser(ownerDocument));
        const style = parseStyle(css);
        try {
          const sheet = readDOMProperty(style, "sheet");
          if (!sheet)
            throw new Error("Stylesheet parser did not create a CSS sheet");
          await visitRules(readDOMProperty(sheet, "cssRules"), responseURL, true);
        } finally {
          readDOMMethod(style, "remove")();
        }
      } catch (error) {
        report(url, error);
      }
    };
    const visitSheet = async (sheet, baseURL) => {
      var _a;
      if (visited.has(sheet) || !matchesMedia(readDOMProperty(sheet, "media")))
        return;
      visited.add(sheet);
      const href = (_a = readDOMProperty(sheet, "href")) !== null && _a !== void 0 ? _a : null;
      if (!includeStylesheet(href))
        return;
      const base = href || baseURL;
      let items;
      try {
        items = readDOMProperty(sheet, "cssRules");
      } catch (error) {
        if (href)
          await visitRemote(href);
        else
          report(base, error);
        return;
      }
      await visitRules(items, base);
    };
    const sheets = /* @__PURE__ */ new Map();
    const addSheet = (sheet) => sheets.set(sheet, readDOMProperty(ownerDocument, "baseURI"));
    const collections = ["styleSheets", "adoptedStyleSheets"];
    collections.forEach((property3) => {
      try {
        const collection = readDOMProperty(ownerDocument, property3);
        if (collection)
          copyDOMCollection(collection).forEach(addSheet);
      } catch (error) {
        loader.reportFailure(readDOMProperty(ownerDocument, "baseURI"), "stylesheet", error, "omit", { prefix: `Unable to read document.${property3}: ` });
      }
    });
    const collectShadowSheets = (element) => {
      const shadow = readDOMProperty(element, "shadowRoot");
      if (shadow) {
        copyDOMCollection(readDOMProperty(shadow, "adoptedStyleSheets") || []).forEach(addSheet);
        readDOMMethod(readDOMMethod(shadow, "querySelectorAll")("style,link"), "forEach")((element2) => {
          const sheet = readDOMProperty(element2, "sheet");
          if (sheet)
            addSheet(sheet);
        });
        copyDOMCollection(readDOMProperty(shadow, "children")).forEach(collectShadowSheets);
      }
      copyDOMCollection(readDOMProperty(element, "children")).forEach(collectShadowSheets);
    };
    collectShadowSheets(node);
    extra.forEach(({ node: node2, sheet, baseURL }) => {
      if (matchesMedia(readDOMMethod(node2, "getAttribute")("media")))
        sheets.set(sheet, baseURL);
    });
    const collected = Array.from(sheets);
    for (let i = 0; i < collected.length; i += 1) {
      const [sheet, baseURL] = collected[i];
      await visitSheet(sheet, baseURL);
    }
    return rules;
  }
  async function prepareFontCSS(node, options, source) {
    const scopes = collectFontScopes(node, source, options);
    const css = await Promise.all(scopes.map(async (scope) => {
      const rules = await collectFontRules(scope.source, options, scope.styles);
      const unique = /* @__PURE__ */ new Set();
      const used = rules.filter((rule) => {
        const identity = JSON.stringify([rule.cssText, rule.baseURL]);
        if (!scope.used.has(rule.family) || unique.has(identity))
          return false;
        unique.add(identity);
        return true;
      });
      return Promise.all(used.map((rule) => {
        let { cssText } = rule;
        if (readDOMProperty(scope.source, "ownerDocument") !== readDOMProperty(source, "ownerDocument")) {
          const name = scopedFontName(readDOMProperty(scope.source, "ownerDocument"), rule.family);
          scope.names.set(rule.family, name);
          const copy = new CSSStyleSheet();
          readDOMMethod(copy, "replaceSync")(cssText);
          const descriptors = readDOMProperty(readDOMProperty(readDOMProperty(copy, "cssRules"), 0), "style");
          const rest = copyDOMCollection(descriptors).filter((property3) => property3 !== "font-family").map((property3) => `${property3}: ${readDOMMethod(descriptors, "getPropertyValue")(property3)};`).join(" ");
          cssText = `@font-face { font-family: ${name}; ${rest} }`;
        }
        return embedResources(cssText, rule.baseURL, options, "font");
      }));
    }));
    return { cssText: css.map((rules) => rules.join("\n")).join("\n"), scopes };
  }
  function applyFontScopes(scopes) {
    scopes.forEach((scope) => {
      const rename = (style) => {
        const value2 = readDOMMethod(style, "getPropertyValue")("font-family");
        if (!value2)
          return false;
        let changed = false;
        const names = fontFamilies(value2).map((family2) => {
          const name = scope.names.get(normalizeFontFamily(family2));
          if (!name)
            return family2;
          changed = true;
          return name;
        });
        if (changed)
          readDOMMethod(style, "setProperty")("font-family", names.join(", "), readDOMMethod(style, "getPropertyPriority")("font-family"));
        return changed;
      };
      scope.nodes.forEach((node) => {
        const style = readDOMProperty(node, "style");
        if (style)
          rename(style);
      });
      scope.styles.forEach(({ node, sheet }) => {
        const visit = (parent) => {
          let changed = false;
          for (let i = readDOMProperty(readDOMProperty(parent, "cssRules"), "length") - 1; i >= 0; i -= 1) {
            const rule = readDOMProperty(readDOMProperty(parent, "cssRules"), i);
            if (readDOMProperty(rule, "type") === CSSRule.FONT_FACE_RULE) {
              readDOMMethod(parent, "deleteRule")(i);
              changed = true;
            } else if (readDOMProperty(rule, "type") === CSSRule.STYLE_RULE) {
              changed = rename(readDOMProperty(rule, "style")) || changed;
            } else if (hasDOMProperty("cssRules", rule)) {
              changed = visit(rule) || changed;
            }
          }
          return changed;
        };
        if (visit(sheet))
          writeDOMProperty(node, "textContent", copyDOMCollection(readDOMProperty(sheet, "cssRules")).map((rule) => readDOMProperty(rule, "cssText")).join("\n"));
      });
    });
  }
  function declaredFontFamilies(cssText) {
    const sheet = new CSSStyleSheet();
    readDOMMethod(sheet, "replaceSync")(cssText);
    const names = /* @__PURE__ */ new Set();
    const visit = (rules) => {
      copyDOMCollection(rules).forEach((rule) => {
        if (readDOMProperty(rule, "type") === CSSRule.FONT_FACE_RULE) {
          names.add(normalizeFontFamily(readDOMMethod(readDOMProperty(rule, "style"), "getPropertyValue")("font-family")));
        } else if (hasDOMProperty("cssRules", rule)) {
          visit(readDOMProperty(rule, "cssRules"));
        }
      });
    };
    visit(readDOMProperty(sheet, "cssRules"));
    return names;
  }
  async function getWebFontCSS(node, options, styleSource = node) {
    if (!readDOMProperty(node, "ownerDocument"))
      throw new Error("Provided element is not within a Document");
    return (await prepareFontCSS(node, options, styleSource)).cssText;
  }
  function getSVGStyleFontCSS(families, loadedFamilies, source, options) {
    const loaded = new Set(loadedFamilies.map(normalizeFontFamily));
    const document2 = readDOMMethod(readDOMProperty(readDOMProperty(source, "ownerDocument"), "implementation"), "createHTMLDocument")();
    const node = Reflect.apply(readDOMProperty(document2, "createElement"), document2, ["div"]);
    families.forEach((value2) => {
      const used = fontFamilies(value2).filter((name) => loaded.has(normalizeFontFamily(name)));
      if (used.length) {
        const span = Reflect.apply(readDOMProperty(document2, "createElement"), document2, ["span"]);
        writeDOMProperty(readDOMProperty(span, "style"), "fontFamily", used.join(", "));
        readDOMMethod(node, "append")(span);
      }
    });
    return readDOMProperty(node, "childElementCount") ? getWebFontCSS(node, options, source) : Promise.resolve("");
  }
  async function embedWebFonts(clonedNode, options, styleSource = clonedNode) {
    var _a;
    if (options.skipFonts && options.fontEmbedCSS == null)
      return;
    let cssText;
    let scopes;
    if (options.fontEmbedCSS != null) {
      cssText = options.fontEmbedCSS;
      const declared = declaredFontFamilies(cssText);
      scopes = collectFontScopes(clonedNode, styleSource, options);
      scopes.forEach((scope) => {
        if (readDOMProperty(scope.source, "ownerDocument") === readDOMProperty(styleSource, "ownerDocument"))
          return;
        scope.used.forEach((family2) => {
          const name = scopedFontName(readDOMProperty(scope.source, "ownerDocument"), family2);
          if (declared.has(normalizeFontFamily(name)))
            scope.names.set(family2, name);
        });
      });
    } else {
      ;
      ({ cssText, scopes } = await prepareFontCSS(clonedNode, options, styleSource));
    }
    (_a = getTask(options)) === null || _a === void 0 ? void 0 : _a.check();
    applyFontScopes(scopes);
    if (cssText) {
      const style = readDOMMethod(readDOMProperty(clonedNode, "ownerDocument"), "createElement")("style");
      writeDOMProperty(style, "textContent", cssText);
      readDOMMethod(clonedNode, "insertBefore")(style, readDOMProperty(clonedNode, "firstChild"));
    }
  }

  // node_modules/html-to-image/es/svg-relative-paint.js
  var ns = "http://www.w3.org/2000/svg";
  async function detectSVGRelativePaintBase(document2, check) {
    const view = readDOMProperty(document2, "defaultView");
    if (!view || readDOMProperty(view, "innerWidth") < 20 || readDOMProperty(view, "innerHeight") < 20)
      return void 0;
    const hostId = uuid(), localId = uuid(), missingId = uuid();
    const svg = readDOMMethod(document2, "createElementNS")(ns, "svg");
    readDOMMethod(svg, "setAttribute")("width", "20");
    readDOMMethod(svg, "setAttribute")("height", "20");
    writeDOMProperty(readDOMProperty(svg, "style"), "cssText", "position:absolute!important;left:0!important;top:0!important;width:20px!important;height:20px!important");
    const defs = readDOMMethod(document2, "createElementNS")(ns, "defs");
    const clip = (id) => {
      const node = readDOMMethod(document2, "createElementNS")(ns, "clipPath");
      readDOMMethod(node, "setAttribute")("id", id);
      const rect = readDOMMethod(document2, "createElementNS")(ns, "rect");
      readDOMMethod(rect, "setAttribute")("width", "10");
      readDOMMethod(rect, "setAttribute")("height", "20");
      readDOMMethod(node, "append")(rect);
      return node;
    };
    readDOMMethod(defs, "append")(clip(hostId), clip(localId));
    readDOMMethod(svg, "append")(defs);
    const xmlDocument = readDOMMethod(readDOMProperty(document2, "implementation"), "createDocument")(ns, "svg");
    const xmlRoot = readDOMProperty(xmlDocument, "documentElement");
    const localDefs = readDOMMethod(xmlDocument, "createElementNS")(ns, "defs");
    readDOMMethod(localDefs, "append")(readDOMMethod(xmlDocument, "importNode")(clip(localId), true));
    readDOMMethod(xmlRoot, "append")(localDefs);
    const base = readDOMProperty(document2, "URL").split("#")[0];
    const targets = [base + "#" + hostId, "#" + localId, "#" + missingId, ""];
    targets.forEach((target, index) => {
      const group = readDOMMethod(xmlDocument, "createElementNS")(ns, "g");
      readDOMMethod(group, "setAttribute")("id", `probe-${index}`);
      const rect = readDOMMethod(xmlDocument, "createElementNS")(ns, "rect");
      readDOMMethod(rect, "setAttribute")("width", "20");
      readDOMMethod(rect, "setAttribute")("height", "20");
      readDOMMethod(rect, "setAttribute")("fill", "green");
      if (target)
        readDOMMethod(rect, "setAttribute")("clip-path", `url(${JSON.stringify(target)})`);
      readDOMMethod(group, "append")(rect);
      readDOMMethod(xmlRoot, "append")(group);
    });
    const text = new XMLSerializer().serializeToString(xmlDocument);
    const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
    const uses = targets.map((_, index) => {
      const use = readDOMMethod(document2, "createElementNS")(ns, "use");
      readDOMMethod(use, "setAttribute")("href", url + `#probe-${index}`);
      readDOMMethod(svg, "append")(use);
      return use;
    });
    try {
      readDOMMethod(readDOMProperty(document2, "documentElement"), "append")(svg);
      const deadline = Date.now() + 5e3;
      while (Date.now() < deadline) {
        check();
        uses.forEach((use) => writeDOMProperty(readDOMProperty(use, "style"), "display", "inline"));
        const widths = uses.map((use) => readDOMProperty(readDOMMethod(use, "getBBox")(), "width"));
        const hits = uses.map((use) => {
          uses.forEach((other) => {
            writeDOMProperty(readDOMProperty(other, "style"), "display", other === use ? "inline" : "none");
          });
          return [5, 15].map((x) => readDOMMethod(document2, "elementFromPoint")(x, 10) === use);
        });
        if (widths.every((width) => width === 20) && hits[1][0] && !hits[1][1] && hits[2].every(Boolean) && hits[3].every(Boolean)) {
          if (hits[0][0])
            return hits[0][1] ? "page" : "file";
          return void 0;
        }
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      check();
      return void 0;
    } finally {
      uses.forEach((use) => readDOMMethod(use, "removeAttribute")("href"));
      readDOMMethod(svg, "remove")();
      URL.revokeObjectURL(url);
    }
  }
  function relativePaintRules(sheet, paintProperties2 = ["fill", "stroke"]) {
    const result = {
      normal: [],
      important: [],
      animated: [],
      unknown: false,
      transitions: false
    };
    if (!sheet)
      return result;
    try {
      const pending2 = copyDOMCollection(readDOMProperty(sheet, "cssRules")).map((rule) => ({
        rule,
        animated: false
      }));
      const seen = /* @__PURE__ */ new WeakSet();
      while (pending2.length) {
        const { rule, animated } = pending2.pop();
        if (seen.has(rule))
          continue;
        seen.add(rule);
        if (hasDOMProperty("style", rule)) {
          const style = readDOMProperty(rule, "style");
          copyDOMCollection(style).forEach((name) => {
            if (/^(?:-webkit-)?transition(?:-|$)/.test(name))
              result.transitions = true;
            const properties2 = name === "all" ? paintProperties2 : paintProperties2.includes(name) ? [name] : [];
            properties2.forEach((property3) => {
              if (!result.normal.includes(property3))
                result.normal.push(property3);
              if (readDOMMethod(style, "getPropertyPriority")(name) === "important" && !result.important.includes(property3))
                result.important.push(property3);
              if (animated && !result.animated.includes(property3))
                result.animated.push(property3);
            });
          });
        }
        if (hasDOMProperty("cssRules", rule)) {
          const nextAnimated = animated || readDOMProperty(rule, "type") === CSSRule.KEYFRAMES_RULE;
          copyDOMCollection(readDOMProperty(rule, "cssRules")).forEach((child) => pending2.push({ rule: child, animated: nextAnimated }));
        }
        if (hasDOMProperty("styleSheet", rule))
          result.unknown = true;
      }
    } catch (_a) {
      result.unknown = true;
    }
    return result;
  }
  function rebaseSVGRelativePaint(computed, measured, original, property3, fileBase, rules, inherited) {
    if (property3 !== "fill" && property3 !== "stroke" || rules.unknown || rules.transitions || readDOMProperty(original, "namespaceURI") !== ns)
      return computed;
    const style = readDOMProperty(original, "style");
    if (readDOMMethod(style, "getPropertyValue")("all") || copyDOMCollection(style).some((name) => /^(?:-webkit-)?transition(?:-|$)/.test(name)))
      return computed;
    const inline2 = readDOMMethod(style, "getPropertyValue")(property3);
    const important = readDOMMethod(style, "getPropertyPriority")(property3) === "important";
    if (inline2 ? !important && (rules.important.includes(property3) || rules.animated.includes(property3)) : rules.normal.includes(property3))
      return computed;
    const raw = inline2 || readDOMMethod(original, "getAttribute")(property3) || "";
    if (inherited && computed === inherited.computed && /^(?:inherit|unset)?$/i.test(raw.trim()))
      return inherited.rebased;
    const values2 = [], marker = "__capture_paint_url__";
    const marked = rewriteSVGStyleURLs(raw, (value2) => {
      values2.push(value2);
      return marker;
    }).trim();
    const prefix = `url(${JSON.stringify(marker)})`;
    if (values2.length !== 1 || !marked.startsWith(prefix) || values2[0].startsWith("#"))
      return computed;
    const fallback = marked.slice(prefix.length).trim();
    if (/\\|\b(?:var|attr|env)\s*\(/i.test(fallback) || fallback.includes("--") || fallback && fallback.toLowerCase() !== "none" && !readDOMMethod(CSS, "supports")("color", fallback) || !readDOMMethod(CSS, "supports")(property3, raw))
      return computed;
    try {
      const expected = new URL(values2[0], readDOMProperty(measured, "baseURI")).href;
      const desired = new URL(values2[0], fileBase()).href;
      if (expected === desired)
        return computed;
      return rewriteSVGStyleURLs(computed, (value2) => value2 === expected ? desired : void 0);
    } catch (_a) {
      return computed;
    }
  }

  // node_modules/html-to-image/es/svg-stylesheet-paint.js
  var ns2 = "http://www.w3.org/2000/svg";
  var indirect = /\b(?:var|attr|env)\s*\(|\b(?:inherit|initial|unset|revert(?:-layer)?)\b/i;
  var motion = /^(?:-webkit-)?(?:animation|transition)(?:-|$)/;
  var selector2 = /^(?:[a-z][\w-]*|\*)?(?:[.#][A-Za-z_][\w-]*|\[[A-Za-z_][\w-]*(?:[~|^$*]?=(?:"[^"\\]*"|'[^'\\]*'|[-\w]+))?(?:\s+[is])?\])*$/;
  function singleURL(value2) {
    const urls = [], marker = "__hti_stylesheet_paint__";
    const text = rewriteSVGStyleURLs(value2, (url) => {
      urls.push(url);
      return marker;
    }).trim();
    return urls.length === 1 && text === `url(${JSON.stringify(marker)})` ? urls[0] : void 0;
  }
  function stylesheetPaintRules(sheet) {
    const result = { unknown: false, rules: [] };
    try {
      const rules = readDOMProperty(sheet, "cssRules");
      for (let i = 0; i < readDOMProperty(rules, "length"); i += 1) {
        const rule = readDOMProperty(rules, i);
        const name = readDOMProperty(rule, "selectorText");
        if (readDOMProperty(rule, "type") !== CSSRule.STYLE_RULE || !name || !selector2.test(name) || name.includes("\\") || hasDOMProperty("cssRules", rule) && readDOMProperty(readDOMProperty(rule, "cssRules"), "length"))
          return { unknown: true, rules: [] };
        const style = readDOMProperty(rule, "style");
        const item = { selector: name };
        const names = copyDOMCollection(style);
        if (names.some((property3) => property3 === "all" || motion.test(property3)) || indirect.test(readDOMProperty(style, "cssText")))
          return { unknown: true, rules: [] };
        for (let p = 0; p < 2; p += 1) {
          const property3 = p ? "stroke" : "fill";
          const value2 = readDOMMethod(style, "getPropertyValue")(property3);
          if (!value2)
            continue;
          const uri = singleURL(value2);
          if (!uri && value2 !== "none" && !readDOMMethod(CSS, "supports")("color", value2))
            return { unknown: true, rules: [] };
          if (readDOMMethod(style, "getPropertyPriority")(property3) === "important")
            item[property3] = uri || value2;
        }
        result.rules.push(item);
      }
    } catch (_a) {
      return { unknown: true, rules: [] };
    }
    return result;
  }
  function freezeStylesheetPaint(computed, measured, original, property3, fileURL, rules) {
    if (property3 !== "fill" || rules.unknown || readDOMProperty(original, "namespaceURI") !== ns2)
      return computed;
    const style = readDOMProperty(original, "style");
    if (readDOMMethod(style, "getPropertyPriority")(property3) === "important" || readDOMMethod(style, "getPropertyValue")("all") || copyDOMCollection(style).some((name) => motion.test(name)) || indirect.test(readDOMProperty(style, "cssText")))
      return computed;
    const value2 = singleURL(computed);
    if (!value2)
      return computed;
    try {
      const target = new URL(value2);
      if (!target.hash)
        return computed;
      const paintURL = target.href;
      const documentURL = new URL(fileURL);
      target.hash = "";
      documentURL.hash = "";
      if (target.href === documentURL.href)
        return computed;
      let matching = false;
      for (let i = 0; i < rules.rules.length; i += 1) {
        const rule = rules.rules[i];
        const candidate = rule[property3];
        if (candidate && readDOMMethod(measured, "matches")(rule.selector)) {
          if (new URL(candidate).href !== paintURL)
            return computed;
          matching = true;
        }
      }
      return matching ? "none" : computed;
    } catch (_a) {
      return computed;
    }
  }
  async function detectStylesheetPaint(document2, check, signal) {
    const tile = 6;
    const columns = 3;
    const width = tile * columns;
    const height = tile * 2;
    const view = readDOMProperty(document2, "defaultView");
    if (!view || readDOMProperty(view, "innerWidth") < width || readDOMProperty(view, "innerHeight") < height)
      return void 0;
    const root = readDOMMethod(document2, "createElementNS")(ns2, "svg");
    const uses = [];
    let sourceURL, targetURL;
    const release = () => {
      uses.splice(0).forEach(({ use }) => readDOMMethod(use, "removeAttribute")("href"));
      readDOMMethod(root, "remove")();
      const urls = [sourceURL, targetURL];
      sourceURL = targetURL = void 0;
      urls.forEach((url) => {
        if (url)
          URL.revokeObjectURL(url);
      });
    };
    try {
      if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        throw signal.reason;
      signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", release, { once: true });
      const local = uuid(), target = uuid(), missing = uuid();
      const names = Array.from({ length: 6 }, () => uuid());
      const pattern = (id) => `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${tile}" height="${tile}"><rect width="${tile}" height="${tile}" fill="green"/></pattern>`;
      targetURL = URL.createObjectURL(new Blob([
        `<svg xmlns="${ns2}"><defs>${pattern(target)}</defs><g id="${names[5]}"><rect width="${tile}" height="${tile}" fill="green"/></g></svg>`
      ], { type: "image/svg+xml" }));
      const values2 = [
        `url("${targetURL}#${target}")`,
        `url(#${local})`,
        "green",
        "none",
        `url("${targetURL}#${missing}") none`
      ];
      const css = values2.map((value2, i) => `#${names[i]} rect{fill:${value2}!important}`).join("");
      sourceURL = URL.createObjectURL(new Blob([
        `<svg xmlns="${ns2}"><defs>${pattern(local)}</defs><style>${css}</style>${names.slice(0, 5).map((name, i) => `<g id="${name}"><rect width="${tile}" height="${tile}" fill="${i === 1 || i === 2 ? "none" : "green"}"/></g>`).join("")}</svg>`
      ], { type: "image/svg+xml" }));
      readDOMMethod(root, "setAttribute")("width", String(width));
      readDOMMethod(root, "setAttribute")("height", String(height));
      readDOMMethod(root, "setAttribute")("style", "position:absolute!important;left:0!important;top:0!important");
      const defs = readDOMMethod(document2, "createElementNS")(ns2, "defs");
      readDOMMethod(defs, "insertAdjacentHTML")("afterbegin", pattern(local));
      readDOMMethod(root, "append")(defs);
      names.forEach((name, i) => {
        const use = readDOMMethod(document2, "createElementNS")(ns2, "use");
        const x = i % columns * tile;
        const y = Math.floor(i / columns) * tile;
        readDOMMethod(use, "setAttribute")("x", String(x));
        readDOMMethod(use, "setAttribute")("y", String(y));
        readDOMMethod(use, "setAttribute")("href", (i === 5 ? targetURL : sourceURL) + "#" + name);
        readDOMMethod(use, "setAttribute")("pointer-events", "visiblePainted");
        readDOMMethod(root, "append")(use);
        uses.push({ use, x, y });
      });
      readDOMMethod(readDOMProperty(document2, "documentElement"), "append")(root);
      const deadline = Date.now() + 5e3;
      let previous;
      while (Date.now() < deadline) {
        check();
        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
          throw signal.reason;
        const widths = uses.map(({ use }) => readDOMProperty(readDOMMethod(use, "getBBox")(), "width"));
        const hits = uses.map(({ use, x, y }) => [1, 3, 5].map((offset) => readDOMMethod(document2, "elementFromPoint")(x + offset, y + 3) === use));
        const known = widths.every((width2) => width2 === tile) && [1, 2, 5].every((i) => hits[i].every(Boolean)) && [3, 4].every((i) => hits[i].every((hit) => !hit));
        const state = JSON.stringify(hits);
        if (known && state === previous) {
          if (hits[0].every(Boolean))
            return true;
          if (hits[0].every((hit) => !hit))
            return false;
          return void 0;
        }
        previous = known ? state : void 0;
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      check();
      if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        throw signal.reason;
      return void 0;
    } finally {
      signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", release);
      release();
    }
  }

  // node_modules/html-to-image/es/svg-style-scope.js
  var installedFontCSS = /* @__PURE__ */ new WeakMap();
  async function detectSVGFragmentPolicy(document2, check) {
    const view = readDOMProperty(document2, "defaultView");
    if (!view || readDOMProperty(view, "innerWidth") < 16 || readDOMProperty(view, "innerHeight") < 11)
      throw new Error("SVG fragment scope probe needs a larger active viewport");
    const ns3 = "http://www.w3.org/2000/svg";
    const id = uuid();
    const svg = readDOMMethod(document2, "createElementNS")(ns3, "svg");
    readDOMMethod(svg, "setAttribute")("width", "20");
    readDOMMethod(svg, "setAttribute")("height", "20");
    writeDOMProperty(readDOMProperty(svg, "style"), "cssText", "position:absolute!important;left:0!important;top:0!important;width:20px!important;height:20px!important");
    writeDOMProperty(svg, "innerHTML", `<defs><clipPath id="${id}"><rect width="12" height="20"/></clipPath></defs>`);
    const xml = `<svg xmlns="${ns3}"><defs><clipPath id="${id}"><rect width="6" height="20"/></clipPath></defs><g id="probe"><rect width="20" height="20" fill="green" clip-path="url(#${id})"/></g><g id="flat"><rect width="20" height="20" fill="green"/></g></svg>`;
    const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml" }));
    const use = readDOMMethod(document2, "createElementNS")(ns3, "use");
    readDOMMethod(use, "setAttribute")("href", url + "#probe");
    const control = readDOMMethod(document2, "createElementNS")(ns3, "use");
    readDOMMethod(control, "setAttribute")("href", url + "#flat");
    readDOMMethod(svg, "append")(use, control);
    try {
      readDOMMethod(readDOMProperty(document2, "documentElement"), "append")(svg);
      const deadline = Date.now() + 5e3;
      while (Date.now() < deadline) {
        check();
        readDOMMethod(readDOMProperty(use, "style"), "removeProperty")("display");
        writeDOMProperty(readDOMProperty(control, "style"), "display", "none");
        const ready = readDOMProperty(readDOMMethod(use, "getBBox")(), "width") === 20;
        const inside = readDOMMethod(document2, "elementFromPoint")(2, 10) === use;
        const outside = readDOMMethod(document2, "elementFromPoint")(15, 10) !== use;
        const page = readDOMMethod(document2, "elementFromPoint")(8, 10) === use;
        writeDOMProperty(readDOMProperty(use, "style"), "display", "none");
        readDOMMethod(readDOMProperty(control, "style"), "removeProperty")("display");
        const flat = readDOMProperty(readDOMMethod(control, "getBBox")(), "width") === 20 && readDOMMethod(document2, "elementFromPoint")(15, 10) === control;
        if (ready && inside && outside && flat)
          return page ? "page" : "file";
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      check();
      throw new Error("SVG fragment scope clipping controls did not become ready");
    } finally {
      readDOMMethod(use, "removeAttribute")("href");
      readDOMMethod(control, "removeAttribute")("href");
      readDOMMethod(svg, "remove")();
      URL.revokeObjectURL(url);
    }
  }
  function pageStyleText(document2, unavailable) {
    const resolve = (text, base) => rewriteSVGStyleURLs(text, (value2) => {
      try {
        return new URL(value2, base).href;
      } catch (_a) {
        return void 0;
      }
    });
    const active = /* @__PURE__ */ new Set();
    const read = (sheet) => {
      if (readDOMProperty(sheet, "disabled"))
        return "";
      if (active.has(sheet))
        return "";
      const base = readDOMProperty(sheet, "href") || readDOMProperty(document2, "baseURI");
      let rules;
      try {
        rules = readDOMProperty(sheet, "cssRules");
      } catch (error) {
        unavailable(base, error);
        return "";
      }
      active.add(sheet);
      let text;
      try {
        text = copyDOMCollection(rules).map((rule) => {
          if (readDOMProperty(rule, "type") === CSSRule.IMPORT_RULE) {
            const imported = rule;
            if (!readDOMProperty(imported, "styleSheet")) {
              unavailable(readDOMProperty(imported, "href"), new Error("Native page stylesheet import is not readable"));
              return "";
            }
            let value2 = read(readDOMProperty(imported, "styleSheet"));
            if (readDOMProperty(imported, "layerName") != null)
              value2 = `@layer ${readDOMProperty(imported, "layerName")}{${value2}}`;
            if (readDOMProperty(imported, "supportsText"))
              value2 = `@supports (${readDOMProperty(imported, "supportsText")}){${value2}}`;
            const media2 = readDOMProperty(readDOMProperty(imported, "media"), "mediaText");
            return media2 && media2 !== "all" ? `@media ${media2}{${value2}}` : value2;
          }
          return resolve(readDOMProperty(rule, "cssText"), base);
        }).join("\n");
      } finally {
        active.delete(sheet);
      }
      const media = readDOMProperty(readDOMProperty(sheet, "media"), "mediaText");
      return media && media !== "all" ? `@media ${media}{${text}}` : text;
    };
    return [
      ...copyDOMCollection(readDOMProperty(document2, "styleSheets")),
      ...copyDOMCollection(readDOMProperty(document2, "adoptedStyleSheets") || [])
    ].map(read).join("\n");
  }
  function snapshotSVGPageStyles(document2, report) {
    const warnings = [];
    let reported = false;
    try {
      const text = pageStyleText(document2, (url, error) => warnings.push({ url, error }));
      return Object.assign(() => {
        if (!reported) {
          reported = true;
          warnings.forEach(({ url, error }) => report(url, error));
        }
        return text;
      }, { complete: warnings.length === 0 });
    } catch (error) {
      return Object.assign(() => {
        throw error;
      }, { complete: false });
    }
  }
  function svgStyleContextKey(host) {
    const properties2 = /* @__PURE__ */ new Map();
    for (let parent = host; parent; parent = readDOMProperty(parent, "parentElement")) {
      const style = readDOMProperty(parent, "style");
      if (!style)
        continue;
      copyDOMCollection(style).forEach((name) => {
        if (name.startsWith("--") && !properties2.has(name))
          properties2.set(name, readDOMMethod(style, "getPropertyValue")(name));
      });
    }
    return JSON.stringify([
      readDOMProperty(readDOMProperty(host, "style"), "cssText"),
      copyDOMCollection(readDOMProperty(host, "attributes")).filter((attribute) => !["id", "class", "href", "style"].includes(readDOMProperty(attribute, "localName"))).map((attribute) => [
        readDOMProperty(attribute, "namespaceURI"),
        readDOMProperty(attribute, "name"),
        readDOMProperty(attribute, "value")
      ]),
      Array.from(properties2).sort(([a], [b]) => a.localeCompare(b))
    ]);
  }
  async function detectSVGStylePolicy(document2, check, reportImportError, reportFragmentError, reportRelativePaintError, measureRelativePaint = false) {
    const widths = [];
    const deadline = performance.now() + 5e3;
    for (let index = 0; index < 4; index++) {
      check();
      const name = uuid();
      const xml = `<svg xmlns="http://www.w3.org/2000/svg" width="21" height="10" viewBox="0 0 21 10"><style>.${name}{display:${index === 0 ? "none" : "block"}}</style><g id="probe"><rect class="${name}" width="10" height="10"/><rect x="20" width="1" height="1"/></g></svg>`;
      const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml" }));
      const style = readDOMMethod(document2, "createElement")("style");
      if (index === 1)
        writeDOMProperty(style, "textContent", `.${name}{display:none!important}`);
      const svg = readDOMMethod(document2, "createElementNS")("http://www.w3.org/2000/svg", "svg");
      writeDOMProperty(readDOMProperty(svg, "style"), "cssText", "position:absolute!important;left:-9999px!important;visibility:hidden!important;display:block!important");
      const use = readDOMMethod(document2, "createElementNS")("http://www.w3.org/2000/svg", "use");
      readDOMMethod(use, "setAttribute")("href", index === 3 ? url : url + "#probe");
      readDOMMethod(svg, "append")(use);
      const control = readDOMMethod(use, "cloneNode")(false);
      readDOMMethod(control, "setAttribute")("href", url + "#probe");
      if (index === 3)
        readDOMMethod(svg, "append")(control);
      try {
        readDOMMethod(readDOMProperty(document2, "documentElement"), "append")(style, svg);
        let width = 0;
        let ready = false;
        while (performance.now() < deadline) {
          check();
          width = readDOMProperty(readDOMMethod(use, "getBBox")(), "width");
          ready = index === 3 ? readDOMProperty(readDOMMethod(control, "getBBox")(), "width") === 21 : width > 0;
          if (ready)
            break;
          await new Promise((resolve) => setTimeout(resolve, 0));
        }
        check();
        if (!ready || width !== 1 && width !== 21 && !(index === 3 && width === 0))
          throw new Error("External SVG style probe did not become ready");
        widths.push(width);
      } finally {
        readDOMMethod(style, "remove")();
        readDOMMethod(svg, "remove")();
        URL.revokeObjectURL(url);
      }
    }
    if (widths[2] !== 21)
      throw new Error("External SVG style probe control was not visible");
    let fragment;
    try {
      fragment = await detectSVGFragmentPolicy(document2, check);
    } catch (error) {
      check();
      reportFragmentError === null || reportFragmentError === void 0 ? void 0 : reportFragmentError(error);
    }
    let imports = {
      dataImports: false,
      fileLayers: "ordered",
      importLayers: "ordered"
    };
    if (widths[0] === 1) {
      try {
        imports = await detectSVGImportPolicy(document2, check);
      } catch (error) {
        check();
        reportImportError === null || reportImportError === void 0 ? void 0 : reportImportError(error);
      }
    }
    let relativePaint;
    if (measureRelativePaint) {
      try {
        relativePaint = await detectSVGRelativePaintBase(document2, check);
      } catch (error) {
        check();
        reportRelativePaintError === null || reportRelativePaintError === void 0 ? void 0 : reportRelativePaintError(error);
      }
    }
    return Object.assign({
      file: widths[0] === 1,
      page: widths[1] === 1,
      whole: widths[3] === 21,
      fragment,
      relativePaint
    }, imports);
  }
  async function detectSVGImportPolicy(document2, check) {
    const name = uuid();
    const data = (css2) => "data:text/css," + encodeURIComponent(css2);
    const css = `@import url("${data(`.${name}-plain{display:none!important}`)}");@import url("${data(`.${name}-import-marker,.${name}-import-priority{display:none!important}`)}") layer(probe);@layer inlineprobe{.${name}-inline-marker,.${name}-inline-priority{display:none!important}}.${name}-inline-priority,.${name}-import-priority{display:block!important}`;
    const ids = [
      "plain",
      "inline-marker",
      "inline-priority",
      "import-marker",
      "import-priority",
      "control"
    ];
    const groups = ids.map((id) => `<g id="${id}"><rect class="${name}-${id}" width="20" height="10"/><rect x="20" width="1" height="1"/></g>`).join("");
    const url = URL.createObjectURL(new Blob([
      `<svg xmlns="http://www.w3.org/2000/svg"><style>${css}</style>${groups}</svg>`
    ], { type: "image/svg+xml" }));
    const svg = readDOMMethod(document2, "createElementNS")("http://www.w3.org/2000/svg", "svg");
    writeDOMProperty(readDOMProperty(svg, "style"), "cssText", "position:absolute!important;left:-9999px!important;opacity:0!important;display:block!important");
    let loaded = false;
    const uses = ids.map((id) => {
      const use = readDOMMethod(document2, "createElementNS")("http://www.w3.org/2000/svg", "use");
      readDOMMethod(use, "setAttribute")("href", url + "#" + id);
      readDOMMethod(svg, "append")(use);
      return use;
    });
    const ready = () => {
      loaded = true;
    };
    readDOMMethod(uses[0], "addEventListener")("load", ready);
    try {
      readDOMMethod(readDOMProperty(document2, "documentElement"), "append")(svg);
      const deadline = Date.now() + 5e3;
      let values2 = [];
      let measured = false;
      while (Date.now() < deadline) {
        check();
        values2 = uses.map((use) => readDOMProperty(readDOMMethod(use, "getBBox")(), "width"));
        const valid = values2[5] === 21 && values2.every((value2) => value2 === 1 || value2 === 21);
        if (valid && (loaded || values2[0] === 1 && values2[3] === 1)) {
          measured = true;
          break;
        }
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      check();
      if (!measured)
        throw new Error("Native SVG data-import probe did not become ready (load=" + loaded + "; widths=" + values2.join(",") + ")");
      const mode = (marker, priority) => marker === 21 ? "none" : priority === 1 ? "ordered" : "flat";
      return {
        dataImports: values2[0] === 1,
        fileLayers: mode(values2[1], values2[2]),
        importLayers: mode(values2[3], values2[4])
      };
    } finally {
      readDOMMethod(uses[0], "removeEventListener")("load", ready);
      readDOMMethod(svg, "remove")();
      URL.revokeObjectURL(url);
    }
  }
  function createSVGStyleEnvironment(source, signal, copyLoadedFonts = true) {
    var _a;
    const baseURI = readDOMProperty(source, "baseURI");
    const baseHref = baseURI.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const width = readOptionalDOMProperty(readDOMProperty(source, "defaultView"), "innerWidth") || 1024;
    const height = readOptionalDOMProperty(readDOMProperty(source, "defaultView"), "innerHeight") || 768;
    const fonts = [];
    if (copyLoadedFonts)
      (_a = readOptionalDOMMethod(readDOMProperty(source, "fonts"), "forEach")) === null || _a === void 0 ? void 0 : _a((font) => {
        if (readDOMProperty(font, "status") === "loaded")
          fonts.push(font);
      });
    let frame;
    let pending2;
    let borrowedFontSet;
    let cancel;
    let resourcesLocked = false;
    let disposed = false;
    const lockResources = (document2) => {
      if (resourcesLocked)
        return;
      const policy = Reflect.apply(readDOMProperty(document2, "createElement"), document2, ["meta"]);
      writeDOMProperty(policy, "httpEquiv", "Content-Security-Policy");
      writeDOMProperty(policy, "content", "img-src 'none'; style-src 'unsafe-inline'");
      readDOMMethod(readDOMProperty(document2, "head"), "append")(policy);
      resourcesLocked = true;
    };
    const dispose = () => {
      disposed = true;
      signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", dispose);
      cancel === null || cancel === void 0 ? void 0 : cancel();
      const currentFrame = frame;
      const fontSet = borrowedFontSet;
      frame = void 0;
      pending2 = void 0;
      borrowedFontSet = void 0;
      try {
        if (fontSet) {
          const removeFont = readDOMMethod(fontSet, "delete");
          fonts.forEach((font) => removeFont(font));
        }
      } finally {
        fonts.length = 0;
        if (currentFrame)
          readDOMMethod(currentFrame, "remove")();
      }
    };
    signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", dispose, { once: true });
    return {
      dispose,
      async measurePolicy(check, reportImportError, reportFragmentError, reportRelativePaintError, measureRelativePaint = false) {
        const document2 = await this.getDocument(true);
        try {
          return await detectSVGStylePolicy(document2, check, reportImportError, reportFragmentError, reportRelativePaintError, measureRelativePaint);
        } finally {
          lockResources(document2);
        }
      },
      getDocument(trustedProbe = false) {
        if (disposed)
          return Promise.reject((signal === null || signal === void 0 ? void 0 : signal.aborted) ? signal.reason : new Error("SVG style environment has been disposed"));
        if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
          dispose();
          return Promise.reject(signal.reason);
        }
        if (!pending2) {
          pending2 = new Promise((resolve, reject2) => {
            frame = readDOMMethod(document, "createElement")("iframe");
            const ownFrame = frame;
            readDOMMethod(ownFrame, "setAttribute")("sandbox", "allow-same-origin");
            readDOMMethod(ownFrame, "setAttribute")("aria-hidden", "true");
            writeDOMProperty(readDOMProperty(ownFrame, "style"), "cssText", `position:fixed!important;left:-99999px!important;top:0!important;width:${width}px!important;height:${height}px!important;opacity:0!important;border:0!important;pointer-events:none!important`);
            let settled = false;
            const finish = (outcome) => {
              if (settled)
                return;
              settled = true;
              clearTimeout(timer);
              signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", abort);
              writeDOMProperty(ownFrame, "onload", null);
              cancel = void 0;
              if ("error" in outcome) {
                readDOMMethod(ownFrame, "remove")();
                reject2(outcome.error);
              } else
                resolve(outcome.document);
            };
            const abort = () => finish({
              error: (signal === null || signal === void 0 ? void 0 : signal.aborted) ? signal.reason : new DOMException("Capture aborted", "AbortError")
            });
            const timer = setTimeout(() => finish({
              error: new Error("SVG style environment did not become ready")
            }), 5e3);
            cancel = abort;
            writeDOMProperty(ownFrame, "onload", () => {
              try {
                const result = readDOMProperty(ownFrame, "contentDocument");
                if (!result || !readDOMMethod(result, "querySelector")("meta[data-svg-style-policy]"))
                  return;
                if (readDOMProperty(result, "baseURI") !== baseURI)
                  throw new Error("SVG style environment could not preserve the source base URI");
                const fontSet = readDOMProperty(result, "fonts");
                fonts.splice(0).forEach((font) => {
                  try {
                    readDOMMethod(fontSet, "add")(font);
                    fonts.push(font);
                    borrowedFontSet = fontSet;
                  } catch (error) {
                    if ((error === null || error === void 0 ? void 0 : error.name) !== "InvalidModificationError")
                      throw error;
                  }
                });
                finish({ document: result });
              } catch (error) {
                finish({ error });
              }
            });
            signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", abort, { once: true });
            if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
              abort();
              return;
            }
            writeDOMProperty(ownFrame, "srcdoc", `<!doctype html><base href="${baseHref}"><meta data-svg-style-policy http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'none'; style-src 'unsafe-inline' data:; img-src blob:; font-src data:; base-uri 'none'; form-action 'none'"><style>html,body{margin:0;overflow:hidden}</style><body></body>`);
            readDOMMethod(readDOMProperty(document, "documentElement"), "append")(ownFrame);
          });
        }
        return trustedProbe ? pending2 : pending2.then((document2) => {
          if (disposed || (signal === null || signal === void 0 ? void 0 : signal.aborted))
            throw (signal === null || signal === void 0 ? void 0 : signal.aborted) ? signal.reason : new Error("SVG style environment has been disposed");
          lockResources(document2);
          return document2;
        });
      }
    };
  }
  async function freezeSVGFragmentStyles(original, copy, styleRoot, host, document2, policy, resolveURLs, pageStyles, prepareFonts, reportFontError, prepareFileStyle, fileBase, fileURL, measureStylesheetPaint, rebaseInactiveFill = false) {
    const view = readDOMProperty(document2, "defaultView") || window;
    const container = readDOMMethod(document2, "createElement")("div");
    const ownStyle = readDOMProperty(host, "style");
    copyDOMCollection(readDOMProperty(host, "attributes")).forEach((attribute) => readDOMMethod(readDOMProperty(container, "style"), "setProperty")(readDOMProperty(attribute, "localName"), readDOMProperty(attribute, "value"), "important"));
    copyDOMCollection(ownStyle).forEach((name) => readDOMMethod(readDOMProperty(container, "style"), "setProperty")(name, readDOMMethod(ownStyle, "getPropertyValue")(name), "important"));
    for (let parent = readDOMProperty(host, "parentElement"); parent; parent = readDOMProperty(parent, "parentElement")) {
      const style = readDOMProperty(parent, "style");
      if (!style)
        continue;
      copyDOMCollection(style).forEach((name) => {
        if (name.startsWith("--") && !readDOMMethod(readDOMProperty(container, "style"), "getPropertyValue")(name))
          readDOMMethod(readDOMProperty(container, "style"), "setProperty")(name, readDOMMethod(style, "getPropertyValue")(name), "important");
      });
    }
    readDOMMethod(readDOMProperty(container, "style"), "setProperty")("position", "absolute", "important");
    readDOMMethod(readDOMProperty(container, "style"), "setProperty")("left", "-9999px", "important");
    readDOMMethod(readDOMProperty(container, "style"), "setProperty")("opacity", "0", "important");
    const shadow = readDOMMethod(container, "attachShadow")({ mode: "open" });
    let paintRules = relativePaintRules();
    let stylesheetRules;
    if (policy.file || policy.page) {
      const sheet = new (readDOMProperty(view, "CSSStyleSheet"))();
      let css = policy.page ? pageStyles() : copyDOMCollection(readDOMMethod(styleRoot, "querySelectorAll")("style")).filter((style) => !readDOMMethod(style, "getAttribute")("type") || readDOMMethod(style, "getAttribute")("type").trim().toLowerCase() === "text/css").map((style) => {
        const text = resolveURLs(readDOMProperty(style, "textContent") || "", style);
        const media = readDOMMethod(style, "getAttribute")("media");
        return media && media !== "all" ? `@media ${media}{${text}}` : text;
      }).join("\n");
      const canFreezeStylesheetPaint = fileURL != null && !policy.page && css.includes("!") && !css.includes("@");
      let complete = pageStyles.complete;
      if (!policy.page) {
        const prepared = await prepareFileStyle(css);
        css = prepared.text;
        complete = prepared.complete;
        if (policy.relativePaint === "file" || canFreezeStylesheetPaint) {
          complete = complete && !readDOMMethod(styleRoot, "querySelector")("link,style[disabled],style[title],style[scoped]") && !copyDOMCollection(readDOMProperty(styleRoot, "childNodes")).some((node) => readDOMProperty(node, "nodeType") === Node.PROCESSING_INSTRUCTION_NODE);
        }
      }
      readDOMMethod(sheet, "replaceSync")(css);
      if (policy.relativePaint === "file") {
        paintRules = relativePaintRules(sheet);
        if (!complete)
          paintRules.unknown = true;
      }
      if (canFreezeStylesheetPaint && complete) {
        const rules = stylesheetPaintRules(sheet);
        if (!rules.unknown && rules.rules.some((rule) => rule.fill))
          stylesheetRules = rules;
      }
      const removeFontFaces = (parent) => {
        for (let index = readDOMProperty(readDOMProperty(parent, "cssRules"), "length") - 1; index >= 0; index--) {
          const rule = readDOMProperty(readDOMProperty(parent, "cssRules"), index);
          if (readDOMProperty(rule, "type") === CSSRule.FONT_FACE_RULE)
            readDOMMethod(parent, "deleteRule")(index);
          else if (hasDOMProperty("cssRules", rule))
            removeFontFaces(rule);
        }
      };
      removeFontFaces(sheet);
      writeDOMProperty(shadow, "adoptedStyleSheets", [sheet]);
    }
    let fragment = readDOMMethod(document2, "importNode")(original, true);
    const neutralizeStyles = (root) => readDOMMethod(readDOMMethod(root, "querySelectorAll")("style"), "forEach")((node) => {
      if (readDOMProperty(node, "textContent"))
        writeDOMProperty(node, "textContent", "/* stylesheet evaluated in the native scope */");
    });
    readDOMMethod(readDOMMethod(fragment, "querySelectorAll")("style"), "forEach")((node) => readDOMMethod(node, "remove")());
    readDOMMethod(shadow, "append")(fragment);
    readDOMMethod(readDOMProperty(document2, "documentElement"), "append")(container);
    try {
      const rebaseRelativePaint = policy.relativePaint === "file" && !paintRules.unknown;
      const originals = rebaseRelativePaint || stylesheetRules ? [
        original,
        ...copyDOMCollection(readDOMMethod(original, "querySelectorAll")("*"))
      ].filter((node) => readDOMProperty(node, "localName") !== "style") : [];
      const animated = originals.length > 0 && (originals.some((node) => ["animate", "animateColor", "set"].includes(readDOMProperty(node, "localName"))) || !!readDOMMethod(styleRoot, "querySelector")("animate,animateColor,set"));
      let sources = [
        fragment,
        ...copyDOMCollection(readDOMMethod(fragment, "querySelectorAll")("*"))
      ];
      const targets = [
        copy,
        ...copyDOMCollection(readDOMMethod(copy, "querySelectorAll")("*"))
      ].filter((node) => readDOMProperty(node, "localName") !== "style");
      const fontCSS = await prepareFonts(sources.map((source) => readDOMProperty(readDOMMethod(view, "getComputedStyle")(source), "fontFamily")));
      if (fontCSS) {
        let installed = installedFontCSS.get(document2);
        if (!installed) {
          installed = /* @__PURE__ */ new Set();
          installedFontCSS.set(document2, installed);
        }
        if (!installed.has(fontCSS)) {
          const fonts = readDOMMethod(document2, "createElement")("style");
          writeDOMProperty(fonts, "textContent", fontCSS);
          readDOMMethod(readDOMProperty(document2, "head"), "append")(fonts);
          installed.add(fontCSS);
        }
        const requested = new Set(sources.map((source) => {
          const style = readDOMMethod(view, "getComputedStyle")(source);
          return readDOMProperty(style, "font") || `${readDOMProperty(style, "fontSize")} ${readDOMProperty(style, "fontFamily")}`;
        }));
        await Promise.all(Array.from(requested, (font) => readDOMMethod(readDOMProperty(document2, "fonts"), "load")(font).catch(reportFontError)));
        const ready = readDOMMethod(fragment, "cloneNode")(true);
        readDOMMethod(fragment, "replaceWith")(ready);
        fragment = ready;
        sources = [
          fragment,
          ...copyDOMCollection(readDOMMethod(fragment, "querySelectorAll")("*"))
        ];
      }
      const stylesheetFills = [];
      const rebasedPaint = rebaseRelativePaint && !animated ? /* @__PURE__ */ new WeakMap() : void 0;
      sources.forEach((source, index) => {
        const style = readDOMMethod(view, "getComputedStyle")(source);
        const target = targets[index];
        const targetStyle = readDOMProperty(target, "style");
        const originalNode = originals[index];
        const parent = rebasedPaint && readDOMProperty(source, "parentElement");
        const parentPaint = parent && (rebasedPaint === null || rebasedPaint === void 0 ? void 0 : rebasedPaint.get(parent));
        const inherited = parentPaint && originalNode && parentPaint.original === readDOMProperty(originalNode, "parentElement") ? parentPaint : void 0;
        copyDOMCollection(style).forEach((name) => {
          let value2 = readDOMMethod(style, "getPropertyValue")(name);
          if ((name === "fill" || name === "stroke") && (!animated || name === "fill" && rebaseInactiveFill) && originalNode && originals.length === sources.length) {
            if (rebaseRelativePaint) {
              const rebased = rebaseSVGRelativePaint(value2, source, originalNode, name, () => fileBase(originalNode), paintRules, inherited === null || inherited === void 0 ? void 0 : inherited[name]);
              if (rebasedPaint && rebased !== value2) {
                const result = rebasedPaint.get(source) || {
                  original: originalNode
                };
                result[name] = { computed: value2, rebased };
                rebasedPaint.set(source, result);
              }
              value2 = rebased;
            }
            if (name === "fill" && !animated && stylesheetRules && fileURL && freezeStylesheetPaint(value2, source, originalNode, name, fileURL, stylesheetRules) !== value2)
              stylesheetFills.push(targetStyle);
          }
          readDOMMethod(targetStyle, "setProperty")(name, value2, "important");
        });
      });
      if (stylesheetFills.length && await measureStylesheetPaint() === false)
        stylesheetFills.forEach((style) => readDOMMethod(style, "setProperty")("fill", "none", "important"));
      neutralizeStyles(copy);
    } finally {
      readDOMMethod(container, "remove")();
    }
  }

  // node_modules/html-to-image/es/svg-pattern-paint.js
  var namespace = "http://www.w3.org/2000/svg";
  function explicitSVGFill(value2) {
    const urls = [];
    const marker = "__hti_direct_pattern__";
    const prefix = `url("${marker}")`;
    const marked = rewriteSVGStyleURLs(value2, (url) => {
      urls.push(url);
      return marker;
    }).trim();
    if (urls.length !== 1 || !marked.startsWith(prefix))
      return void 0;
    const fallback = marked.slice(prefix.length).trim();
    if (!/\\|\b(?:var|attr|env|currentcolor)\b/i.test(fallback) && (fallback === "none" || readDOMMethod(CSS, "supports")("color", fallback)) && readDOMMethod(CSS, "supports")("fill", value2))
      return { url: urls[0], fallback };
    return void 0;
  }
  async function detectDirectSVGPatternPaint(document2, check) {
    const view = readDOMProperty(document2, "defaultView");
    if (!view || readDOMProperty(view, "innerWidth") < 30 || readDOMProperty(view, "innerHeight") < 6)
      return void 0;
    const pattern = (id) => `<pattern id="${id}" patternUnits="userSpaceOnUse" width="6" height="6"><rect width="6" height="6" fill="green"/></pattern>`;
    const external = uuid(), local = uuid();
    const root = readDOMMethod(document2, "createElementNS")(namespace, "svg");
    const url = URL.createObjectURL(new Blob([
      `<svg xmlns="${namespace}"><defs>${pattern(external)}</defs><g id="solid"><rect width="6" height="6" fill="green"/></g></svg>`
    ], { type: "image/svg+xml" }));
    try {
      readDOMMethod(root, "setAttribute")("style", "position:absolute!important;left:0!important;top:0!important;width:30px!important;height:6px!important");
      writeDOMProperty(root, "innerHTML", `<defs>${pattern(local)}</defs>` + [
        `url(${url}#${external}) none`,
        `url(#${local}) none`,
        "none",
        `url(${url}#missing) none`
      ].map((fill, i) => `<rect x="${i * 6}" width="6" height="6" fill="${fill}" pointer-events="visiblePainted"/>`).join("") + `<use x="24" href="${url}#solid" pointer-events="visiblePainted"/>`);
      const tiles = copyDOMCollection(readDOMProperty(root, "children")).slice(1);
      readDOMMethod(readDOMProperty(document2, "documentElement"), "append")(root);
      const deadline = Date.now() + 1e3;
      let previous = null;
      while (Date.now() < deadline) {
        check();
        const hits = tiles.map((tile, i) => readDOMMethod(document2, "elementFromPoint")(i * 6 + 3, 3) === tile);
        if (hits[1] && hits[4]) {
          const result = hits[2] || hits[3] ? void 0 : hits[0];
          if (result === previous)
            return result;
          previous = result;
        } else
          previous = null;
        await new Promise((resolve) => setTimeout(resolve, 16));
      }
      check();
      return void 0;
    } finally {
      readDOMMethod(root, "remove")();
      URL.revokeObjectURL(url);
    }
  }

  // node_modules/html-to-image/es/svg-smil-policy.js
  var namespace2 = "http://www.w3.org/2000/svg";
  var animations = "animate,animateColor,animateTransform,animateMotion,set,discard,mpath";
  var selfPointerEvent = /^([A-Za-z_]\w*(?:-[\w-]+)?)\.(click|mouseover|mouseout)([+-]\d+(?:\.\d+)?(?:h|min|ms|s)?)?$/;
  function hasExternalConstantFillSet(original, root) {
    if (readDOMProperty(root, "nodeType") !== Node.DOCUMENT_NODE)
      return false;
    const svg = readDOMProperty(root, "documentElement");
    if (readDOMProperty(svg, "namespaceURI") !== namespace2 || readDOMProperty(svg, "localName") !== "svg" || readDOMProperty(original, "namespaceURI") !== namespace2 || readDOMProperty(original, "localName") !== "symbol" || readDOMProperty(original, "parentElement") !== svg || copyDOMCollection(readDOMMethod(original, "querySelectorAll")("*")).some((element) => readDOMProperty(element, "namespaceURI") !== namespace2))
      return false;
    const nodes = copyDOMCollection(readDOMMethod(root, "querySelectorAll")(animations));
    if (nodes.length !== 1)
      return false;
    const set = nodes[0];
    const attributes = copyDOMCollection(readDOMProperty(set, "attributes"));
    if (readDOMProperty(set, "localName") !== "set" || readDOMProperty(set, "namespaceURI") !== namespace2 || readDOMProperty(set, "parentElement") !== svg || readDOMProperty(readDOMProperty(set, "childNodes"), "length") !== 0 || attributes.some((attribute) => readDOMProperty(attribute, "namespaceURI")) || attributes.map((attribute) => readDOMProperty(attribute, "name")).sort().join(",") !== "attributeName,begin,href,to" || readDOMMethod(set, "getAttribute")("attributeName") !== "fill" || readDOMMethod(set, "getAttribute")("begin") !== "0s" || !["red", "green", "blue", "black", "white"].includes(readDOMMethod(set, "getAttribute")("to") || ""))
      return false;
    const href = readDOMMethod(set, "getAttribute")("href") || "";
    if (!/^#[A-Za-z_][\w.-]*$/.test(href))
      return false;
    const targets = copyDOMCollection(readDOMMethod(root, "querySelectorAll")("[id]")).filter((element) => readDOMMethod(element, "getAttribute")("id") === href.slice(1));
    return targets.length === 1 && readDOMProperty(targets[0], "namespaceURI") === namespace2 && readDOMProperty(targets[0], "localName") === "rect" && readDOMMethod(original, "contains")(targets[0]);
  }
  function safeConstantFillDependency(root, id, patternSets, isolatedHTTPDocument = false) {
    const wholeDocument = readDOMProperty(root, "nodeType") === Node.DOCUMENT_NODE;
    const isolated = isolatedHTTPDocument && wholeDocument;
    const pointerTarget = (value2) => {
      const [first, ...alternatives] = isolated ? value2.split(";") : [value2];
      const match = selfPointerEvent.exec(isolated ? first.trim() : first);
      if (!match)
        return void 0;
      const [, target, event, offset] = match;
      if (isolated)
        return alternatives.every((timing) => {
          var _a;
          return ((_a = selfPointerEvent.exec(timing.trim())) === null || _a === void 0 ? void 0 : _a[1]) === target;
        }) ? target : void 0;
      if (patternSets === "ignores-dashed-click" && event === "click" && !offset && target.includes("-"))
        return target;
      return void 0;
    };
    if (wholeDocument && copyDOMCollection(readDOMProperty(root, "childNodes")).some((node) => {
      const type = readDOMProperty(node, "nodeType");
      return type === Node.DOCUMENT_TYPE_NODE || type === Node.PROCESSING_INSTRUCTION_NODE;
    }))
      return false;
    const documentRoot = wholeDocument ? readDOMProperty(root, "documentElement") : root;
    const elements2 = [
      documentRoot,
      ...copyDOMCollection(readDOMMethod(documentRoot, "querySelectorAll")("*"))
    ];
    const allowed = {
      svg: ["xmlns", "width", "height", "viewBox"],
      defs: [],
      pattern: [
        "id",
        "x",
        "y",
        "width",
        "height",
        "patternUnits",
        "patternContentUnits"
      ],
      rect: ["id", "x", "y", "width", "height", "fill"],
      set: ["attributeName", "begin", "to"]
    };
    if (elements2.some((element) => {
      const name = readDOMProperty(element, "localName"), names = allowed[name];
      if (readDOMProperty(element, "namespaceURI") !== namespace2 || !Array.isArray(names))
        return true;
      return copyDOMCollection(readDOMProperty(element, "attributes")).some((attribute) => {
        const key = readDOMProperty(attribute, "name"), value2 = readDOMProperty(attribute, "value");
        if (!names.includes(key))
          return true;
        if (key === "xmlns")
          return value2 !== namespace2;
        if (readDOMProperty(attribute, "namespaceURI"))
          return true;
        if (key === "id")
          return !/^[A-Za-z_][\w.-]*$/.test(value2);
        if (key === "attributeName")
          return value2 !== "fill";
        if (key === "begin")
          return value2 !== "0s" && value2 !== "indefinite" && !pointerTarget(value2);
        if (key === "fill" || key === "to")
          return !["red", "green", "blue", "black", "white"].includes(value2);
        if (key === "patternUnits" || key === "patternContentUnits")
          return !["userSpaceOnUse", "objectBoundingBox"].includes(value2);
        if (key === "viewBox")
          return !/^[-\d.]+(?:[ ,]+[-\d.]+){3}$/.test(value2);
        return !/^-?\d+(?:\.\d+)?$/.test(value2);
      });
    }))
      return false;
    const targets = elements2.filter((element) => readDOMMethod(element, "getAttribute")("id") === id);
    if (targets.length !== 1 || readDOMProperty(targets[0], "localName") !== "pattern")
      return false;
    const sets = elements2.filter((element) => readDOMProperty(element, "localName") === "set");
    if (!sets.length)
      return true;
    if (!patternSets || sets.length !== 1 && !isolated)
      return false;
    const ids = /* @__PURE__ */ new Map();
    elements2.forEach((element) => {
      const name = readDOMMethod(element, "getAttribute")("id");
      if (name)
        ids.set(name, (ids.get(name) || 0) + 1);
    });
    return sets.every((set) => {
      const parent = readDOMProperty(set, "parentElement");
      if (!parent || readDOMProperty(parent, "localName") !== "rect" || readDOMProperty(parent, "parentElement") !== targets[0] || readDOMProperty(readDOMProperty(set, "childNodes"), "length") !== 0 || copyDOMCollection(readDOMProperty(set, "attributes")).map((attribute) => readDOMProperty(attribute, "name")).sort().join(",") !== "attributeName,begin,to")
        return false;
      const eventTarget = pointerTarget(readDOMMethod(set, "getAttribute")("begin") || "");
      if (!eventTarget)
        return sets.length === 1;
      return readDOMMethod(parent, "getAttribute")("id") === eventTarget && ids.get(eventTarget) === 1;
    });
  }
  function svgIgnoresDashedClickTiming(document2) {
    const view = readDOMProperty(document2, "defaultView");
    if (!view)
      return false;
    const create = readDOMMethod(document2, "createElementNS");
    const svg = create(namespace2, "svg");
    const target = (suffix2, offset) => {
      const id = "timing-" + uuid() + "-" + suffix2;
      const rect = create(namespace2, "rect");
      const animation = create(namespace2, "set");
      const setRect = readDOMMethod(rect, "setAttribute");
      setRect("id", id);
      setRect("width", "2");
      setRect("height", "2");
      setRect("fill", "green");
      const setTiming = readDOMMethod(animation, "setAttribute");
      setTiming("attributeName", "fill");
      setTiming("to", "blue");
      setTiming("begin", id + ".click" + offset);
      setTiming("dur", "10s");
      readDOMMethod(rect, "append")(animation);
      return { rect, animation };
    };
    const dashed = target("plain", "");
    const control = target("offset", "+0s");
    const color = (rect) => readDOMMethod(readDOMMethod(view, "getComputedStyle")(rect), "getPropertyValue")("fill");
    readDOMMethod(svg, "append")(dashed.rect, control.rect);
    try {
      readDOMMethod(readDOMProperty(document2, "documentElement"), "append")(svg);
      readDOMMethod(svg, "pauseAnimations")();
      readDOMMethod(svg, "setCurrentTime")(1);
      if (color(dashed.rect) !== "rgb(0, 128, 0)" || color(control.rect) !== "rgb(0, 128, 0)")
        return false;
      readDOMMethod(dashed.rect, "dispatchEvent")(new MouseEvent("click", { bubbles: true }));
      readDOMMethod(control.rect, "dispatchEvent")(new MouseEvent("click", { bubbles: true }));
      readDOMMethod(svg, "setCurrentTime")(2);
      if (color(dashed.rect) !== "rgb(0, 128, 0)" || color(control.rect) !== "rgb(0, 0, 255)" || readDOMMethod(control.animation, "getStartTime")() !== 1)
        return false;
      try {
        readDOMMethod(dashed.animation, "getStartTime")();
        return false;
      } catch (error) {
        return error.name === "InvalidStateError";
      }
    } catch (_a) {
      return false;
    } finally {
      readDOMMethod(svg, "remove")();
    }
  }
  async function detectExternalConstantFillSet(document2, check, signal) {
    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
      throw signal.reason;
    const id = uuid();
    const create = (name, attributes = {}) => {
      const element = readDOMMethod(document2, "createElementNS")(namespace2, name);
      Object.entries(attributes).forEach(([key, value2]) => readDOMMethod(element, "setAttribute")(key, value2));
      return element;
    };
    const svg = create("svg", { width: "20", height: "40" });
    const urls = [];
    const release = () => {
      readDOMMethod(svg, "remove")();
      urls.splice(0).forEach((url) => URL.revokeObjectURL(url));
    };
    signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", release, { once: true });
    try {
      const symbol = (name, target, fill) => `<symbol id="${name}" viewBox="0 0 20 40"><rect id="${target}" width="20" height="20" fill="${fill}"/><rect x="0" y="30" width="2" height="2" fill="green"/></symbol>`;
      const blob = (xml) => {
        const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml" }));
        urls.push(url);
        return url;
      };
      const plain = blob(`<svg xmlns="${namespace2}">${symbol("shape", id + "p", "none")}${symbol("green", id + "g", "green")}</svg>`);
      const animated = blob(`<svg xmlns="${namespace2}">${symbol("shape", id + "a", "none")}<set href="#${id}a" attributeName="fill" to="green" begin="0s"/></svg>`);
      writeDOMProperty(readDOMProperty(svg, "style"), "cssText", "position:absolute;left:0;top:0;width:20px;height:40px");
      const local = create("g");
      const rect = create("rect", {
        id: id + "i",
        width: "20",
        height: "20",
        fill: "none"
      });
      readDOMMethod(local, "append")(rect, create("rect", {
        x: "0",
        y: "30",
        width: "2",
        height: "2",
        fill: "green"
      }));
      readDOMMethod(svg, "append")(local, create("set", {
        href: "#" + id + "i",
        attributeName: "fill",
        to: "green",
        begin: "0s"
      }));
      const uses = [plain + "#shape", plain + "#green", animated + "#shape"].map((href) => {
        const use = create("use", { href, width: "20", height: "40" });
        readDOMMethod(readDOMProperty(use, "style"), "setProperty")("pointer-events", "visiblePainted", "important");
        readDOMMethod(svg, "append")(use);
        return use;
      });
      uses.push(local);
      readDOMMethod(readDOMProperty(document2, "documentElement"), "append")(svg);
      const deadline = Date.now() + 5e3;
      let previous;
      while (Date.now() < deadline) {
        check();
        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
          throw signal.reason;
        const hits = uses.map((use) => {
          uses.forEach((other) => writeDOMProperty(readDOMProperty(other, "style"), "display", other === use ? "inline" : "none"));
          return {
            target: readDOMMethod(use, "contains")(readDOMMethod(document2, "elementFromPoint")(10, 10)),
            sentinel: readDOMMethod(use, "contains")(readDOMMethod(document2, "elementFromPoint")(1, 31))
          };
        });
        const qualified = hits.every((hit) => hit.sentinel) && !hits[0].target && hits[1].target && hits[3].target;
        if (qualified && previous === hits[2].target)
          return hits[2].target;
        previous = qualified ? hits[2].target : void 0;
        await new Promise((resolve) => setTimeout(resolve, 16));
      }
      check();
      if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        throw signal.reason;
      throw new Error("SVG constant-set paint controls did not become ready");
    } finally {
      signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", release);
      release();
    }
  }

  // node_modules/html-to-image/es/css-list.js
  function splitCssList(text) {
    const result = [];
    let start = 0, depth = 0, quote = "", escaped = false;
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      if (escaped) {
        escaped = false;
        continue;
      }
      if (char === String.fromCharCode(92)) {
        escaped = true;
        continue;
      }
      if (quote) {
        if (char === quote)
          quote = "";
        continue;
      }
      if (char === '"' || char === "'") {
        quote = char;
        continue;
      }
      if (char === "(" || char === "[")
        depth++;
      if (char === ")" || char === "]")
        depth--;
      if (char === "," && !depth) {
        result.push(text.slice(start, i));
        start = i + 1;
      }
    }
    result.push(text.slice(start));
    return result.map((part) => part.trim());
  }

  // node_modules/html-to-image/es/snapshot-density.js
  var geometry = [
    "width",
    "height",
    "top",
    "right",
    "bottom",
    "left",
    "margin-top",
    "margin-right",
    "margin-bottom",
    "margin-left",
    "padding-top",
    "padding-right",
    "padding-bottom",
    "padding-left",
    "border-top-width",
    "border-right-width",
    "border-bottom-width",
    "border-left-width"
  ];
  var pixels = /^-?\d+(?:\.\d+)?px$/;
  var radiusPixels = /^(?:\d+(?:\.\d+)?px\s*){1,2}$/;
  var initial = (value2, expected) => !value2 || value2 === expected;
  var responsive = /(?:var|env|attr|calc|min|max|clamp|anchor|anchor-size)\s*\(|(?:\d|\.)(?:[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|r?em|ex|ch|r?lh)\b|\\/i;
  var pseudoProperties = /* @__PURE__ */ new Set([
    "all",
    "content",
    "display",
    "float",
    "position",
    "left",
    "top",
    "width",
    "height",
    "margin",
    "margin-top",
    "margin-right",
    "margin-bottom",
    "margin-left",
    "overflow",
    "overflow-x",
    "overflow-y",
    "scroll-snap-align",
    "scroll-margin-left",
    "scroll-margin-right",
    "scroll-margin-top",
    "scroll-margin-bottom"
  ]);
  function safeDensityRules(rules, root) {
    return Array.from(rules).every((rule) => {
      var _a;
      if (rule.type === CSSRule.STYLE_RULE) {
        const item = rule;
        if (((_a = item.cssRules) === null || _a === void 0 ? void 0 : _a.length) || !/^\.u[a-z0-9]+::(?:before|after)$/.test(item.selectorText))
          return false;
        const origin = item.selectorText.replace(/::(?:before|after)$/, "");
        if (root.querySelectorAll(origin).length !== 1)
          return false;
        const style = root.ownerDocument.createElementNS("http://www.w3.org/1999/xhtml", "div").style;
        style.cssText = item.cssText.slice(item.cssText.indexOf("{") + 1, -1);
        const value2 = (name) => style.getPropertyValue(name);
        return ['""', "''"].includes(value2("content")) && ["", "initial", "static"].includes(value2("position")) && value2("display") === "block" && value2("float") === "left" && value2("width") === "100%" && value2("height") === "1px" && value2("margin-top") === "0px" && value2("margin-left") === "0px" && value2("margin-right") === "-100%" && value2("margin-bottom") === "-1px" && value2("overflow-x") === "hidden" && value2("overflow-y") === "hidden" && ["start", "start start"].includes(value2("scroll-snap-align")) && ["left", "right", "top", "bottom"].every((side) => pixels.test(value2("scroll-margin-" + side))) && Array.from(style).every((name) => value2(name) === "initial" && style.getPropertyPriority(name) === "important" || name === "all" && value2(name) === "" && [
          "position",
          "transform",
          "background-color",
          "font-family",
          "box-shadow",
          "filter",
          "opacity",
          "animation-name"
        ].every((reset) => value2(reset) === "initial" && style.getPropertyPriority(reset) === "important") || name !== "all" && pseudoProperties.has(name) && style.getPropertyPriority(name) === "important" && !responsive.test(value2(name)) && !/[a-z-]+\s*\(/i.test(value2(name)));
      }
      const group = rule;
      return /^@layer(?:\s+[\w.-]+)?\s*\{/.test(rule.cssText) && !!group.cssRules && safeDensityRules(group.cssRules, root);
    });
  }
  var polygonPoint = /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|%)\s+-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|%)$/;
  function isSimplePolygon(value2) {
    var _a;
    const points = (_a = /^polygon\((.*)\)$/.exec(value2)) === null || _a === void 0 ? void 0 : _a[1].split(",");
    return !!points && points.length >= 3 && points.every((point) => polygonPoint.test(point.trim()));
  }
  function hasStableRasterGeometry(root, rulesSafe, transparent2, requireFractionalGeometry, embeddedImage, allowStaticRoot = false, allowPolygonClip = false) {
    const bitmap = embeddedImage === null || embeddedImage === void 0 ? void 0 : embeddedImage.node;
    const rootImage = root.localName === "img";
    if (!rulesSafe || !rootImage && root.style.position !== "absolute" && !(allowStaticRoot && root.style.position === "static") && !((transparent2 || bitmap) && root.style.position === "relative"))
      return false;
    let fractionalGeometry = false;
    const nodes = [
      root,
      ...Array.from(root.querySelectorAll("*"))
    ];
    if (nodes.length > 128)
      return false;
    if (requireFractionalGeometry && !nodes.some((node) => geometry.some((name) => {
      const text = node.style.getPropertyValue(name);
      return pixels.test(text) && !Number.isInteger(parseFloat(text));
    })))
      return false;
    for (let index = 0; index < nodes.length; index += 1) {
      const node = nodes[index];
      const image = rootImage && index === 0;
      const style = node.style;
      const value2 = (name) => style.getPropertyValue(name);
      const background = value2("background-image");
      const polygonClip = allowPolygonClip && isSimplePolygon(value2("clip-path"));
      const ordinaryGradient = transparent2 && /^linear-gradient\(/i.test(background) && splitCssList(background).length === 1;
      if (Array.from(style).includes("all") || responsive.test(node.getAttribute("style") || "") || !image && node !== bitmap && ![
        "div",
        "span",
        "p",
        "section",
        "article",
        "main",
        "aside",
        "header",
        "footer"
      ].includes(node.localName) || !["block", "inline-block"].includes(value2("display")) || !["static", "relative", "absolute"].includes(value2("position")) || !pixels.test(value2("width")) || !pixels.test(value2("height")) || !["", "1", "normal"].includes(value2("zoom")) || !initial(value2("opacity"), "1") || !initial(value2("float"), "none") || !initial(value2("clear"), "none") || !initial(value2("column-count"), "auto") || !initial(value2("column-width"), "auto") || !initial(value2("animation-name"), "none") || !initial(value2("content-visibility"), "visible") || !initial(value2("writing-mode"), "horizontal-tb") || !initial(value2("direction"), "ltr") || !initial(value2("mix-blend-mode"), "normal") || !initial(value2("clip"), "auto") || !["", "normal", "none"].includes(value2("content")) || !["", "normal", "auto"].includes(value2("position-anchor")) || !initial(value2("anchor-name"), "none") || !initial(value2("position-area"), "none") || !initial(value2("will-change"), "auto") || !initial(value2("contain"), "none") && !((image || node === bitmap && (embeddedImage === null || embeddedImage === void 0 ? void 0 : embeddedImage.sizeContainment)) && value2("contain") === "size") || !initial(value2("container-type"), "normal") || !initial(value2("transform-style"), "flat") || !initial(value2("visibility"), "visible") || !initial(value2("z-index"), "auto") || !initial(value2("isolation"), "auto") && !(transparent2 && index === 0 && value2("isolation") === "isolate") || !initial(background, "none") && !ordinaryGradient || !initial(value2("clip-path"), "none") && !polygonClip || value2("display") === "inline-block" && value2("vertical-align") !== "top" || ["auto", "scroll"].some((kind) => value2("overflow-x") === kind || value2("overflow-y") === kind) && (value2("scrollbar-width") !== "none" || value2("overflow-anchor") !== "none") || [
        "transform",
        "translate",
        "scale",
        "rotate",
        "perspective",
        "offset-path",
        "filter",
        "backdrop-filter",
        "box-shadow",
        "text-shadow",
        "border-image-source",
        "mask-image",
        "mask-border-source",
        "-webkit-mask-box-image-source",
        "-webkit-box-reflect"
      ].some((name) => !initial(value2(name), "none")) || ["mask-border", "-webkit-mask-box-image"].some((name) => value2(name) && !/^none(?:\s|$)/.test(value2(name))) || Array.from(style).some((name) => name.startsWith("--") || name.includes("radius") && !/^(?:0(?:px|%)?\s*)*$/.test(value2(name)) && !(transparent2 && (node !== bitmap || (embeddedImage === null || embeddedImage === void 0 ? void 0 : embeddedImage.rounded)) && index > 0 && radiusPixels.test(value2(name))) || responsive.test(value2(name)) || !(/^corner-.*-shape$/.test(name) && value2(name) === "superellipse(1)") && (value2(name).match(/[a-z-]+\s*\(/gi) || []).some((match) => !/^rgba?\s*\($/i.test(match) && !(polygonClip && ["clip-path", "-webkit-clip-path"].includes(name)) && !(ordinaryGradient && name === "background-image" && /^linear-gradient\($/i.test(match)))))
        return false;
      for (let property3 = 0; property3 < geometry.length; property3 += 1) {
        const name = geometry[property3];
        const text = value2(name);
        if (text && text !== "auto" && !pixels.test(text))
          return false;
        if ((name.startsWith("margin-") || name.startsWith("padding-") || name.startsWith("border-")) && text && parseFloat(text) !== 0)
          return false;
        if (pixels.test(text) && !Number.isInteger(parseFloat(text)))
          fractionalGeometry = true;
      }
      if (Array.from(node.childNodes).some((child) => child.nodeType === Node.CDATA_SECTION_NODE))
        return false;
      const directText = Array.from(node.childNodes).some((child) => child.nodeType === Node.TEXT_NODE && (child.textContent || "").length > 0);
      if (directText && (Array.from(node.childNodes).some((child) => child.nodeType === Node.TEXT_NODE && /[^\t\n\r\x20-\x7e]/.test(child.textContent || "")) || value2("font-family") !== "monospace" || value2("white-space") !== "pre" || !["", "normal", "400"].includes(value2("font-weight")) || !initial(value2("font-style"), "normal") || !["", "normal", "100%"].includes(value2("font-stretch")) || !initial(value2("font-variant"), "normal") || !initial(value2("text-transform"), "none") || !initial(value2("text-decoration-line"), "none") || !initial(value2("text-indent"), "0px") || !["", "normal", "0px"].includes(value2("word-spacing")) || !initial(value2("line-break"), "auto") || !initial(value2("word-break"), "normal") || !initial(value2("overflow-wrap"), "normal") || !pixels.test(value2("font-size")) || !pixels.test(value2("line-height")) || !["", "normal", "0px"].includes(value2("letter-spacing")) || !initial(value2("font-variation-settings"), "normal") || !initial(value2("font-feature-settings"), "normal")))
        return false;
    }
    return !requireFractionalGeometry || fractionalGeometry;
  }
  function canScaleSnapshot(root, rulesSafe, transparent2 = false, videoFrame) {
    return hasStableRasterGeometry(root, rulesSafe, transparent2, true, videoFrame && { node: videoFrame });
  }
  function canReframeVideoSnapshot(root, videoFrame, allowStaticRoot = false) {
    return hasStableRasterGeometry(root, true, true, false, { node: videoFrame, rounded: true }, allowStaticRoot);
  }
  function stillPng(encoded, color) {
    const bytes = atob(encoded);
    if (!bytes.startsWith("\x89PNG\r\n\n"))
      return;
    if (color && (bytes.slice(12, 16) !== "IHDR" || bytes.charCodeAt(24) !== 8 || !(color === "opaque" ? [2] : [4, 6]).includes(bytes.charCodeAt(25))))
      return;
    let dataSeen = false;
    for (let offset = 8; offset + 12 <= bytes.length; ) {
      const size = pngInteger(bytes, offset);
      const type = bytes.slice(offset + 4, offset + 8);
      offset += 12 + size;
      if (offset > bytes.length || type === "acTL" || color === "alpha" && ["iCCP", "cICP", "gAMA", "cHRM"].includes(type) || color === "opaque" && ["tRNS", "eXIf"].includes(type))
        return;
      if (type === "IDAT") {
        if (color !== "opaque")
          return bytes;
        dataSeen = true;
      }
      if (color === "opaque" && type === "IEND")
        return dataSeen ? bytes : void 0;
    }
    return void 0;
  }
  function pngInteger(bytes, offset) {
    return bytes.charCodeAt(offset) * 16777216 + bytes.charCodeAt(offset + 1) * 65536 + bytes.charCodeAt(offset + 2) * 256 + bytes.charCodeAt(offset + 3);
  }
  function staticPngSize(source, opaque = false) {
    const prefix = "data:image/png;base64,";
    if (!source.startsWith(prefix))
      return void 0;
    try {
      const bytes = stillPng(source.slice(prefix.length), opaque ? "opaque" : void 0);
      if (!bytes || bytes.slice(12, 16) !== "IHDR")
        return void 0;
      return { width: pngInteger(bytes, 16), height: pngInteger(bytes, 20) };
    } catch (_a) {
      return void 0;
    }
  }
  function staticBitmapSize(source) {
    const prefix = "data:image/jpeg;base64,";
    if (!source.startsWith(prefix))
      return staticPngSize(source);
    try {
      const bytes = atob(source.slice(prefix.length));
      if (!bytes.startsWith("\xFF\xD8"))
        return void 0;
      const readShort = (offset) => bytes.charCodeAt(offset) * 256 + bytes.charCodeAt(offset + 1);
      for (let offset = 2; offset + 4 <= bytes.length; ) {
        if (bytes.charCodeAt(offset) !== 255)
          return void 0;
        while (bytes.charCodeAt(offset) === 255)
          offset += 1;
        const marker = bytes.charCodeAt(offset);
        offset += 1;
        if (marker === 217 || marker === 218)
          return void 0;
        if (marker === 1)
          continue;
        const size = readShort(offset);
        if (!Number.isInteger(size) || size < 2 || offset + size > bytes.length)
          return void 0;
        if (marker >= 192 && marker <= 207 && ![196, 200, 204].includes(marker))
          return size >= 8 ? { width: readShort(offset + 5), height: readShort(offset + 3) } : void 0;
        offset += size;
      }
    } catch (_a) {
    }
    return void 0;
  }
  function isStillBitmap(source) {
    const mime = /^data:image\/(png|jpeg);base64,/i.exec(source);
    if (!mime)
      return false;
    const encoded = source.slice(mime[0].length);
    try {
      if (mime[1].toLowerCase() === "jpeg")
        return atob(encoded.slice(0, 4)) === "\xFF\xD8\xFF";
      return !!stillPng(encoded);
    } catch (_a) {
    }
    return false;
  }
  function numericObjectOffset(value2, free, ratio) {
    const position = parseFloat(value2);
    return value2.endsWith("%") ? position / 100 * free : position * ratio;
  }
  function canReadbackPictureBitmap(image, srcset, width, height, ratio, natural, positionStep = 1) {
    const { style } = image;
    const source = /^data:image\/png;base64,([A-Za-z0-9+/=]+) ([\d.eE+-]+)x$/.exec(srcset);
    const position = style.objectPosition.trim().split(/\s+/);
    if (!source || Number(source[2]) !== ratio || image.hasAttribute("src") || image.getAttribute("srcset") || image.childNodes.length || style.position !== "static" || !["none", "scale-down"].includes(style.objectFit) || position.length !== 2 || !initial(style.getPropertyValue("object-view-box"), "none") || !initial(style.imageRendering, "auto") || !initial(style.outlineStyle, "none") || !hasStableRasterGeometry(image, true, false, false))
      return false;
    const png = stillPng(source[1], "alpha");
    if (!png)
      return false;
    const box = [width * ratio, height * ratio];
    const size = [pngInteger(png, 16), pngInteger(png, 20)];
    if (size[0] !== natural.width || size[1] !== natural.height)
      return false;
    return position.every((value2, axis) => {
      const free = box[axis] - size[axis];
      if (size[axis] <= 0 || free < 0)
        return false;
      if (!/^(\d+(?:\.\d+)?)(%|px)$/.test(value2))
        return false;
      const offset = numericObjectOffset(value2, free, ratio);
      return Number.isInteger(offset / positionStep) && offset <= free;
    });
  }
  function denseAutoImage(root, image, ratio, sourcePosition) {
    const srcset = image.getAttribute("srcset");
    if (!srcset)
      return;
    const png = /^(data:image\/png;base64,[A-Za-z0-9+/=]+) ([\d.eE+-]+)x$/.exec(srcset);
    const density2 = Number(png === null || png === void 0 ? void 0 : png[2]);
    const { style } = image;
    if (!png || !(density2 > 0 && Number.isFinite(density2)) || root.localName !== "div" || root.childNodes.length !== 1 || image.localName !== "img" || image.namespaceURI !== "http://www.w3.org/1999/xhtml" || image.hasAttribute("src") || image.hasAttribute("hidden") || image.hasAttribute("popover") || image.childNodes.length || style.display !== "block" || style.position !== "static" || style.objectFit !== "none" || !/^-?\d+(?:\.\d+)?(?:px|%) -?\d+(?:\.\d+)?(?:px|%)$/.test(style.objectPosition) || !initial(style.getPropertyValue("object-view-box"), "none") || !initial(style.imageRendering, "auto") || !initial(style.outlineStyle, "none") || !initial(root.style.outlineStyle, "none") || !initial(root.style.backgroundImage, "none") || !initial(style.backgroundImage, "none") || !hasStableRasterGeometry(root, true, true, false, { node: image, sizeContainment: true }, true))
      return void 0;
    const size = staticPngSize(png[1], true);
    if (!size)
      return void 0;
    const width = size.width / density2;
    const height = size.height / density2;
    const downsample = density2 > ratio;
    let rasterPosition;
    if (downsample) {
      const position = style.objectPosition.split(" ");
      const precision = (sourcePosition === null || sourcePosition === void 0 ? void 0 : sourcePosition.serialized) === style.objectPosition ? sourcePosition.values : void 0;
      const box = [style.width, style.height];
      const layoutWidth = Math.round(width * 64);
      const layoutHeight = size.height * layoutWidth / size.width;
      const exactLayoutSize = density2 === size.width * 64 / layoutWidth && Number.isInteger(layoutHeight);
      const extents = exactLayoutSize ? [layoutWidth / 64, layoutHeight / 64] : [width, height];
      let resolvedPosition = false;
      const visible = extents.every((extent, axis) => {
        if (!pixels.test(box[axis]))
          return false;
        const limit = parseFloat(box[axis]);
        const value2 = position[axis];
        const free = limit - extent;
        let offset = numericObjectOffset(value2, free, 1);
        const exactClip = exactLayoutSize && Number.isInteger(limit * 64);
        const percentage = value2.endsWith("%");
        const serialized = parseFloat(value2);
        let resolve = !Number.isInteger(offset * ratio);
        if (resolve && (!exactClip || !Number.isInteger((percentage ? serialized / 100 : offset) * 64)))
          return false;
        const precise = exactClip ? precision === null || precision === void 0 ? void 0 : precision[axis] : void 0;
        if (precise !== void 0 && precise !== Math.fround(serialized)) {
          const sourceOffset = percentage ? Math.fround(Math.fround(precise * free) / 100) : precise;
          if (Math.trunc(sourceOffset * 64) !== Math.trunc(offset * 64)) {
            offset = sourceOffset;
            resolve = true;
          }
        }
        if (resolve) {
          offset = Math.trunc(offset * 64) / 64;
          position[axis] = `${offset}px`;
          resolvedPosition = true;
        }
        const edge = offset + extent;
        return Number.isFinite(limit) && limit > 0 && offset < limit && edge > 0 && (offset >= 0 && edge <= limit || Number.isInteger(limit * ratio) || exactClip);
      });
      if (!visible)
        return void 0;
      if (resolvedPosition)
        rasterPosition = position.join(" ");
    }
    const deviceWidth = Math.ceil(width * ratio);
    const deviceHeight = Math.ceil(height * ratio);
    if (deviceWidth > 0 && deviceHeight > 0 && deviceWidth <= 2048 && deviceHeight <= 2048 && deviceWidth * deviceHeight <= 1024 * 1024)
      return { srcset, downsample, rasterPosition };
  }
  function canScaleEmbeddedImage(root) {
    const style = root.style;
    const position = style.objectPosition.trim().split(/\s+/);
    return root.localName === "img" && !root.childNodes.length && !root.getAttribute("srcset") && style.position === "static" && style.objectFit === "contain" && position.length === 2 && position.every((part) => /^-?\d+(?:\.\d+)?(?:%|px)$/.test(part)) && initial(style.getPropertyValue("object-view-box"), "none") && initial(style.imageRendering, "auto") && initial(style.outlineStyle, "none") && hasStableRasterGeometry(root, true, false, false) && isStillBitmap(root.getAttribute("src") || "");
  }
  function hasRoundedSolidFills(root) {
    if (root.childNodes.length !== root.children.length || root.children.length > 127)
      return false;
    const fills = Array.from(root.children);
    return fills.every((node) => {
      const style = node.style;
      const color = /^rgba?\([\d.,\s]+\)$/.test(style.backgroundColor);
      return node.localName === "div" && !node.childNodes.length && style.position === "absolute" && initial(style.backgroundImage, "none") && color && !/^rgba\([^)]*,\s*0(?:\.0+)?\)$/.test(style.backgroundColor);
    }) && fills.some(({ style }) => [
      style.borderTopLeftRadius,
      style.borderTopRightRadius,
      style.borderBottomRightRadius,
      style.borderBottomLeftRadius
    ].some((radius) => radiusPixels.test(radius) && radius.trim().split(/\s+/).every((value2) => parseFloat(value2) > 0))) && hasStableRasterGeometry(root, true, true, false);
  }
  function hasSolidPolygonClip(root) {
    const children = Array.from(root.children);
    const boxes = [root, ...children];
    return root.childNodes.length === children.length && children.length <= 127 && children.every((node) => node.namespaceURI === root.namespaceURI && node.localName === "div" && !node.childNodes.length) && boxes.every(({ style }) => /^rgba?\([\d.,\s]+\)$/.test(style.backgroundColor) && initial(style.backgroundImage, "none") && initial(style.backgroundClip, "border-box") && initial(style.outlineStyle, "none")) && boxes.some(({ style }) => isSimplePolygon(style.clipPath)) && hasStableRasterGeometry(root, true, true, false, void 0, true, true);
  }

  // node_modules/html-to-image/es/picture-layer-readback.js
  var __rest = function(s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
      t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
      for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
        if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
          t[p[i]] = s[p[i]];
      }
    return t;
  };
  var html = "http://www.w3.org/1999/xhtml";
  var zero = (value2) => !value2 || /^(?:0(?:px|%)?\s*)+$/.test(value2);
  var initial2 = (value2, expected) => !value2 || value2 === expected;
  var backgroundLayersMatch = (value2, matches3) => splitCssList(value2).every(matches3);
  var isBackdropBox = (value2) => ["", "border-box", "padding-box", "content-box"].includes(value2);
  var pixel = (value2) => /^-?\d+(?:\.\d+)?px$/.test(value2) ? parseFloat(value2) : NaN;
  var localBackgroundPosition = /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|%)$/;
  var noRepeat = ["no-repeat", "no-repeat no-repeat"];
  var transparent = (value2) => ["", "transparent", "rgba(0, 0, 0, 0)"].includes(value2);
  var opaqueSRGB = /^rgb\(\s*\d+(?:\.\d+)?\s*,\s*\d+(?:\.\d+)?\s*,\s*\d+(?:\.\d+)?\s*\)$/;
  var translucentSRGB = /^rgba\(\s*\d+(?:\.\d+)?\s*,\s*\d+(?:\.\d+)?\s*,\s*\d+(?:\.\d+)?\s*,\s*0\.\d+\s*\)$/;
  var visibleGroupOpacity = /^(?:1|0\.\d*[1-9]\d*)$/;
  var basicBackdropClip = /^(?:border-box\s+)?(inset|circle|ellipse|polygon)\(([^()]+)\)(?:\s+border-box)?$/;
  var containsPaint = (style) => /(?:^|\s)(?:paint|content|strict)(?:\s|$)/.test(style.contain);
  function htmlChildren(node) {
    if (Array.from(node.childNodes).some((child) => child.nodeType !== Node.ELEMENT_NODE && child.nodeType !== Node.COMMENT_NODE && !(child.nodeType === Node.TEXT_NODE && /^[\t\n\f\r ]*$/.test(child.textContent || ""))))
      return;
    const children = Array.from(node.children);
    return children.every((element) => element.namespaceURI === html) ? children : void 0;
  }
  function isLocalRadialGradient(layer) {
    const gradient = /^radial-gradient\((.+)\)$/i.exec(layer);
    if (!gradient)
      return false;
    return gradient[1].replace(/rgba?\([\d.,%/+\s-]+\)/gi, "").split(/[\s,]+/).every((token) => !token || /^(?:ellipse|circle|at|center|left|right|top|bottom|closest-side|closest-corner|farthest-side|farthest-corner|transparent)$/i.test(token) || /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:%|px)?$/.test(token));
  }
  function nonRepeatingBackdropOffset(style, ratio) {
    const layers = splitCssList(style.backgroundImage);
    const positions = style.backgroundPosition.trim().split(/\s+/);
    if (layers.length !== 1 || !isLocalRadialGradient(layers[0]) || !noRepeat.includes(style.backgroundRepeat) || positions.length !== 2)
      return;
    const deviceOffset = (value2) => {
      if (zero(value2) || value2.endsWith("%") && localBackgroundPosition.test(value2))
        return 0;
      const cssPixels = pixel(value2);
      return Number.isSafeInteger(cssPixels) ? cssPixels * ratio : NaN;
    };
    const [x, y] = positions.map(deviceOffset);
    if (![x, y].every(Number.isSafeInteger) || !x && !y)
      return;
    const matchesAxis = (axis, offset) => {
      const value2 = style.getPropertyValue("background-position-" + axis);
      return !value2 || deviceOffset(value2) === offset;
    };
    if (matchesAxis("x", x) && matchesAxis("y", y))
      return { x, y };
  }
  function stableRadialBackdrop(style, { aligned: allowEquivalentBoxes, backgroundOffset }) {
    const value2 = (name) => style.getPropertyValue(name);
    const positions = [
      "background-position",
      "background-position-x",
      "background-position-y"
    ];
    const repeatedLayers = splitCssList(value2("background-repeat"));
    const repeatModes = ["", "repeat", "repeat repeat", ...noRepeat];
    const hasNonRepeatingLayer = repeatedLayers.some((layer) => noRepeat.includes(layer));
    return splitCssList(style.backgroundImage).every(isLocalRadialGradient) && backgroundLayersMatch(value2("background-attachment"), (layer) => initial2(layer, "scroll")) && backgroundLayersMatch(value2("background-blend-mode"), (layer) => initial2(layer, "normal")) && backgroundLayersMatch(value2("background-origin"), allowEquivalentBoxes ? isBackdropBox : (layer) => initial2(layer, "padding-box")) && repeatedLayers.every((layer) => repeatModes.includes(layer)) && backgroundLayersMatch(value2("background-size"), (layer) => ["", "auto", "auto auto"].includes(layer)) && // Auto-sized gradients fill the positioning box. Percentage positions
    // therefore resolve to zero, including in no-repeat layers.
    positions.every((property3) => backgroundLayersMatch(value2(property3), (layer) => layer.trim().split(/\s+/).every((axis) => zero(axis) || localBackgroundPosition.test(axis) && (!hasNonRepeatingLayer || backgroundOffset !== void 0 || axis.endsWith("%")))));
  }
  function stableBox(style, opacity = "1", clipPath = "none", backdropPhase) {
    const value2 = (name) => style.getPropertyValue(name);
    const allowEquivalentBoxes = (backdropPhase === null || backdropPhase === void 0 ? void 0 : backdropPhase.aligned) === true;
    return ["block", "flow-root"].includes(style.display) && !value2("all") && initial2(style.visibility, "visible") && initial2(style.opacity, opacity) && initial2(style.direction, "ltr") && initial2(style.writingMode, "horizontal-tb") && initial2(value2("float"), "none") && initial2(value2("clear"), "none") && initial2(value2("column-count"), "auto") && initial2(value2("column-width"), "auto") && initial2(value2("transform-style"), "flat") && initial2(value2("will-change"), "auto") && ["", "auto", "none"].includes(value2("appearance")) && ["", "normal", "none"].includes(value2("content")) && initial2(value2("animation-name"), "none") && initial2(value2("content-visibility"), "visible") && initial2(value2("mix-blend-mode"), "normal") && ["", "auto", "normal"].includes(value2("position-anchor")) && initial2(value2("position-area"), "none") && initial2(value2("position-try"), "none") && initial2(value2("position-visibility"), "anchors-visible") && // The backdrop check requires zero padding and border widths, so its
    // background boxes have the same edges.
    ["background-clip", "-webkit-background-clip"].every((property3) => backgroundLayersMatch(value2(property3), allowEquivalentBoxes ? isBackdropBox : (layer) => initial2(layer, "border-box"))) && ["", "0px", "content-box"].includes(value2("overflow-clip-margin")) && ["overflow-x", "overflow-y"].every((property3) => ["", "visible", "hidden", "clip"].includes(value2(property3))) && initial2(value2("outline-style"), "none") && initial2(value2("clip"), "auto") && initial2(value2("clip-path"), clipPath) && initial2(value2("-webkit-clip-path"), clipPath) && ["", "normal", "1"].includes(value2("zoom")) && (initial2(value2("background-image"), "none") || backdropPhase && stableRadialBackdrop(style, backdropPhase)) && [
      "filter",
      "backdrop-filter",
      "box-shadow",
      "border-image-source",
      "mask-image",
      "mask-border-source",
      "-webkit-mask-box-image-source",
      "-webkit-box-reflect",
      "transform",
      "translate",
      "scale",
      "rotate",
      "perspective",
      "offset-path"
    ].every((property3) => initial2(value2(property3), "none")) && ["mask-border", "-webkit-mask-box-image"].every((property3) => {
      const mask = value2(property3);
      return !mask || /^none(?:\s|$)/.test(mask);
    }) && ["min-width", "min-height", "min-inline-size", "min-block-size"].every((property3) => ["", "auto", "0px"].includes(value2(property3))) && ["max-width", "max-height", "max-inline-size", "max-block-size"].every((property3) => initial2(value2(property3), "none")) && [
      "top",
      "right",
      "bottom",
      "left",
      "inline-start",
      "inline-end",
      "block-start",
      "block-end"
    ].every((side) => ["margin-" + side, "padding-" + side, "border-" + side + "-width"].every((property3) => zero(value2(property3)))) && Array.from(style).every((property3) => !property3.includes("radius") || zero(value2(property3)));
  }
  function positionedBox(style, ratio, { opacity = "1", clipPath = "none", allowFractionalOrigin = false, isBackdrop = false } = {}) {
    const x = pixel(style.left) * ratio;
    const y = pixel(style.top) * ratio;
    const width = pixel(style.width) * ratio;
    const height = pixel(style.height) * ratio;
    const origin = [x, y];
    const aligned = origin.every(Number.isInteger);
    const backgroundOffset = isBackdrop && aligned ? nonRepeatingBackdropOffset(style, ratio) : void 0;
    const backdropPhase = isBackdrop ? { aligned, backgroundOffset } : void 0;
    const value2 = (name) => style.getPropertyValue(name);
    if (style.position !== "absolute" || !stableBox(style, opacity, clipPath, backdropPhase) || ![width, height].every(Number.isInteger) || !aligned && (!allowFractionalOrigin || !origin.every((offset) => Math.abs(offset - Math.round(offset / ratio) * ratio) < 0.5)) || x < 0 || y < 0 || width <= 0 || height <= 0 || !initial2(value2("inset-inline-start"), style.left) || !initial2(value2("inset-block-start"), style.top) || !initial2(value2("inline-size"), style.width) || !initial2(value2("block-size"), style.height))
      return;
    return Object.assign({ x, y, width, height }, backgroundOffset && { backgroundOffset });
  }
  function opaqueBackdropBox(bounds, clipPath, ratio) {
    if (clipPath === "none")
      return bounds;
    const match = basicBackdropClip.exec(clipPath);
    if (!match || match[1] !== "inset")
      return;
    const values2 = match[2].trim().split(/\s+/);
    if (values2.length > 4)
      return;
    const [top, right = top, bottom = top, left = right] = values2;
    const inset = (value2, extent) => {
      const distance = /^-?\d+(?:\.\d+)?%$/.test(value2) ? parseFloat(value2) / 100 * extent : pixel(value2) * ratio;
      return Math.max(0, Math.ceil(distance));
    };
    const x = inset(left, bounds.width);
    const y = inset(top, bounds.height);
    const width = bounds.width - x - inset(right, bounds.width);
    const height = bounds.height - y - inset(bottom, bounds.height);
    if (width > 0 && height > 0)
      return { x: bounds.x + x, y: bounds.y + y, width, height };
  }
  function intersectBoxes(one, other) {
    const x = Math.max(one.x, other.x);
    const y = Math.max(one.y, other.y);
    const width = Math.min(one.x + one.width, other.x + other.width) - x;
    const height = Math.min(one.y + one.height, other.y + other.height) - y;
    if (width > 0 && height > 0)
      return { x, y, width, height };
  }
  function layerShape(root, styles, width, height, ratio) {
    const rootStyle = styles(root);
    if (root.localName !== "div" || rootStyle.position !== "relative" || !stableBox(rootStyle) || pixel(rootStyle.width) !== width || pixel(rootStyle.height) !== height || !initial2(rootStyle.getPropertyValue("inline-size"), rootStyle.width) || !initial2(rootStyle.getPropertyValue("block-size"), rootStyle.height) || [
      "left",
      "right",
      "top",
      "bottom",
      "inset-inline-start",
      "inset-inline-end",
      "inset-block-start",
      "inset-block-end"
    ].some((property3) => !["", "auto", "0px"].includes(rootStyle.getPropertyValue(property3))) || root.querySelector("dialog[open], [popover]"))
      return;
    const children = htmlChildren(root);
    if (!children || !children.length || children.length > 32)
      return;
    const layers = children.map(styles);
    if (layers.some((style2) => style2.position !== "absolute" || !/^-?\d+$/.test(style2.zIndex)))
      return;
    const order = layers.map((style2) => Number(style2.zIndex));
    if (order.some((level) => level < -2147483648 || level > 2147483647))
      return;
    const top = Math.max(...order);
    const index = order.indexOf(top);
    if (top <= 0 || index !== order.lastIndexOf(top))
      return;
    const layer = children[index];
    const style = layers[index];
    const opacity = style.opacity || "1";
    if (!visibleGroupOpacity.test(opacity))
      return;
    const box = positionedBox(style, ratio, {
      opacity,
      allowFractionalOrigin: true
    });
    const pictures = htmlChildren(layer);
    if (layer.localName !== "div" || !box || !containsPaint(style) || box.x + box.width > width * ratio || box.y + box.height > height * ratio || !(pictures === null || pictures === void 0 ? void 0 : pictures.length) || pictures.length > 32)
      return;
    const opaqueFill = opaqueSRGB.test(style.backgroundColor);
    if (!opaqueFill && !translucentSRGB.test(style.backgroundColor) && !transparent(style.backgroundColor))
      return;
    const fractional = ![box.x, box.y].every(Number.isInteger);
    const x = Math.ceil(box.x);
    const y = Math.ceil(box.y);
    let backdrops = [];
    let readbackBox = {
      x,
      y,
      width: Math.floor(box.x + box.width) - x,
      height: Math.floor(box.y + box.height) - y
    };
    if (readbackBox.width <= 0 || readbackBox.height <= 0)
      return;
    if (!opaqueFill || opacity !== "1") {
      const readBackdrop = (behind, rootBacked2) => {
        var _a;
        const background = layers[behind];
        const clipPath = background.getPropertyValue("clip-path") || "none";
        const color = background.backgroundColor;
        const alpha = background.opacity || "1";
        if (order[behind] < 0 || children[behind].localName !== "div" || ((_a = htmlChildren(children[behind])) === null || _a === void 0 ? void 0 : _a.length) !== 0 || !containsPaint(background) || !(opaqueSRGB.test(color) || rootBacked2 && (translucentSRGB.test(color) || transparent(color))) || (rootBacked2 ? !visibleGroupOpacity.test(alpha) || clipPath !== "none" && !basicBackdropClip.test(clipPath) : alpha !== "1"))
          return;
        const positioned = positionedBox(background, ratio, {
          opacity: alpha,
          clipPath,
          allowFractionalOrigin: fractional,
          isBackdrop: true
        });
        if (!positioned)
          return;
        const { backgroundOffset } = positioned, bounds = __rest(positioned, ["backgroundOffset"]);
        return Object.assign({
          index: behind,
          bounds,
          clipPath
        }, backgroundOffset && { backgroundOffset });
      };
      const lower = order.flatMap((_, layer2) => layer2 === index ? [] : [layer2]);
      const rootBacked = !fractional && [width * ratio, height * ratio].every(Number.isInteger) && opaqueSRGB.test(rootStyle.backgroundColor) ? lower.map((layer2) => readBackdrop(layer2, true)) : void 0;
      if (rootBacked === null || rootBacked === void 0 ? void 0 : rootBacked.every((layer2) => layer2 !== void 0)) {
        backdrops = rootBacked;
        readbackBox = { x: 0, y: 0, width: width * ratio, height: height * ratio };
      } else {
        const next = Math.max(...lower.map((layer2) => order[layer2]));
        if (next < 0)
          return;
        const behind = order.indexOf(next);
        if (behind !== order.lastIndexOf(next))
          return;
        const backdrop = readBackdrop(behind, false);
        if (!backdrop)
          return;
        const { bounds, clipPath } = backdrop;
        if (fractional) {
          if (clipPath !== "none" || !sameBox(box, bounds))
            return;
        } else {
          const covered = opaqueBackdropBox(bounds, clipPath, ratio);
          const overlap = covered && intersectBoxes(box, covered);
          if (!overlap)
            return;
          readbackBox = overlap;
        }
        backdrops = [backdrop];
      }
    }
    const positionStep = fractional ? ratio : 1;
    const images = pictures.map((picture) => {
      const children2 = htmlChildren(picture);
      const image = children2 === null || children2 === void 0 ? void 0 : children2[children2.length - 1];
      const sources = children2 === null || children2 === void 0 ? void 0 : children2.slice(0, -1);
      const pictureStyle = styles(picture);
      const pictureBox = positionedBox(pictureStyle, ratio);
      if (picture.localName !== "picture" || !transparent(pictureStyle.backgroundColor) || !image || image.localName !== "img" || !(sources === null || sources === void 0 ? void 0 : sources.length) || sources.some((source) => source.localName !== "source" || source.childNodes.length || !["", "none", "inline"].includes(styles(source).display) || !initial2(styles(source).boxShadow, "none") || !initial2(styles(source).filter, "none") || !initial2(styles(source).outlineStyle, "none")) || !pictureBox || pictureBox.x % positionStep !== 0 || pictureBox.y % positionStep !== 0 || pictureBox.x + pictureBox.width > box.width || pictureBox.y + pictureBox.height > box.height)
        return;
      const imageStyle = styles(image);
      if (!stableBox(imageStyle) || !transparent(imageStyle.backgroundColor) || imageStyle.position !== "static" || pixel(imageStyle.width) * ratio !== pictureBox.width || pixel(imageStyle.height) * ratio !== pictureBox.height)
        return;
      return { image, sources, box: pictureBox };
    });
    if (!images.every((image) => image !== void 0))
      return;
    return { index, backdrops, opacity, box, readbackBox, images, positionStep };
  }
  function sameBox(left, right) {
    return left.x === right.x && left.y === right.y && left.width === right.width && left.height === right.height;
  }
  function deviceBox(bounds, origin, ratio) {
    return {
      x: (bounds.left - origin.left) * ratio,
      y: (bounds.top - origin.top) * ratio,
      width: bounds.width * ratio,
      height: bounds.height * ratio
    };
  }
  function observePictureLayer(root, rect, ratio) {
    const style = readDOMMethod(window, "getComputedStyle");
    const layout = layerShape(root, style, rect.width, rect.height, ratio);
    if (!layout)
      return;
    const layer = root.children[layout.index];
    const measured = readDOMMethod(layer, "getBoundingClientRect")();
    if (!sameBox(layout.box, deviceBox(measured, rect, ratio)))
      return;
    if (layout.backdrops.some(({ index, bounds }) => {
      const element = root.children[index];
      const measured2 = readDOMMethod(element, "getBoundingClientRect")();
      return !sameBox(bounds, deviceBox(measured2, rect, ratio));
    }))
      return;
    const images = layout.images.map(({ image, sources, box }) => {
      if (!readDOMProperty(image, "complete") || sources.some((source) => Array.from(readDOMMethod(source, "getClientRects")()).some((bounds) => bounds.width !== 0 || bounds.height !== 0)))
        return;
      const actual = readDOMMethod(image, "getBoundingClientRect")();
      if (!sameBox(box, deviceBox(actual, measured, ratio)))
        return;
      return {
        box,
        bitmap: {
          width: readDOMProperty(image, "naturalWidth") * ratio,
          height: readDOMProperty(image, "naturalHeight") * ratio
        }
      };
    });
    if (!images.every((image) => image !== void 0))
      return;
    return {
      index: layout.index,
      backdrops: layout.backdrops,
      opacity: layout.opacity,
      box: layout.box,
      readbackBox: layout.readbackBox,
      images
    };
  }
  function frozenPictureLayer(root, width, height, ratio, witness) {
    const layout = layerShape(root, (node) => node.style, width, height, ratio);
    if (!layout || layout.index !== witness.index || layout.backdrops.length !== witness.backdrops.length || layout.backdrops.some(({ index, bounds, clipPath, backgroundOffset }, position) => {
      var _a, _b;
      const source = witness.backdrops[position];
      return index !== source.index || clipPath !== source.clipPath || (backgroundOffset === null || backgroundOffset === void 0 ? void 0 : backgroundOffset.x) !== ((_a = source.backgroundOffset) === null || _a === void 0 ? void 0 : _a.x) || (backgroundOffset === null || backgroundOffset === void 0 ? void 0 : backgroundOffset.y) !== ((_b = source.backgroundOffset) === null || _b === void 0 ? void 0 : _b.y) || !sameBox(bounds, source.bounds);
    }) || layout.opacity !== witness.opacity || !sameBox(layout.box, witness.box) || !sameBox(layout.readbackBox, witness.readbackBox) || layout.images.length !== witness.images.length)
      return;
    const unchanged = layout.images.every(({ image, sources, box }, index) => {
      const original = witness.images[index];
      const active = sources.filter((source) => source.getAttribute("srcset"));
      return sameBox(box, original.box) && active.length === 1 && !active[0].hasAttribute("media") && canReadbackPictureBitmap(image, active[0].getAttribute("srcset"), box.width / ratio, box.height / ratio, ratio, original.bitmap, layout.positionStep);
    });
    return unchanged ? layout.readbackBox : void 0;
  }
  function replaceOpaquePictureLayer(target, image, { x, y, width, height }) {
    try {
      const crop = readDOMMethod(document, "createElement")("canvas");
      writeDOMProperty(crop, "width", width);
      writeDOMProperty(crop, "height", height);
      const reader = readDOMMethod(crop, "getContext")("2d", {
        alpha: true,
        willReadFrequently: true
      });
      if (!reader)
        return;
      const { width: outputWidth, height: outputHeight } = target.canvas;
      reader.drawImage(image, -x, -y, outputWidth, outputHeight);
      const pixels5 = reader.getImageData(0, 0, width, height);
      for (let index = 3; index < pixels5.data.length; index += 4) {
        if (pixels5.data[index] !== 255)
          return;
      }
      target.putImageData(pixels5, x, y);
    } catch (_a) {
    }
  }

  // node_modules/html-to-image/es/style-parent.js
  function nodeProperty(node, key) {
    var _a;
    const get2 = (_a = Object.getOwnPropertyDescriptor(Node.prototype, key)) === null || _a === void 0 ? void 0 : _a.get;
    return get2 ? Reflect.apply(get2, node, []) : void 0;
  }
  function elementProperty(node, key) {
    var _a;
    const get2 = (_a = Object.getOwnPropertyDescriptor(Element.prototype, key)) === null || _a === void 0 ? void 0 : _a.get;
    return get2 ? Reflect.apply(get2, node, []) : void 0;
  }
  function nodeRoot(node) {
    var _a;
    const method2 = (_a = Object.getOwnPropertyDescriptor(Node.prototype, "getRootNode")) === null || _a === void 0 ? void 0 : _a.value;
    return typeof method2 === "function" ? Reflect.apply(method2, node, []) : void 0;
  }
  function elementStyle(node) {
    var _a;
    const get2 = (_a = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "style")) === null || _a === void 0 ? void 0 : _a.get;
    return get2 ? Reflect.apply(get2, node, []) : void 0;
  }
  function getStyleParent(node) {
    var _a;
    const slot = elementProperty(node, "assignedSlot");
    if (slot)
      return slot;
    const parent = nodeProperty(node, "parentElement");
    if (parent)
      return parent;
    const root = nodeRoot(node);
    if (!root || nodeProperty(root, "nodeType") !== Node.DOCUMENT_FRAGMENT_NODE)
      return null;
    const get2 = (_a = Object.getOwnPropertyDescriptor(ShadowRoot.prototype, "host")) === null || _a === void 0 ? void 0 : _a.get;
    try {
      return get2 ? Reflect.apply(get2, root, []) : null;
    } catch (_b) {
      return null;
    }
  }

  // node_modules/html-to-image/es/webkit-fractional-grid.js
  var nativeRatioGetter = (() => {
    try {
      if (typeof window === "undefined" || typeof Window === "undefined")
        return;
      const descriptor = Object.getOwnPropertyDescriptor(Window.prototype, "devicePixelRatio") || Object.getOwnPropertyDescriptor(window, "devicePixelRatio");
      const getter = descriptor === null || descriptor === void 0 ? void 0 : descriptor.get;
      return getter && /\{\s*\[native code\]\s*\}/.test(Function.prototype.toString.call(getter)) ? getter : void 0;
    } catch (_a) {
      return void 0;
    }
  })();
  function supportedSafari272(userAgent, vendor) {
    try {
      const ua = userAgent !== null && userAgent !== void 0 ? userAgent : typeof navigator === "undefined" ? "" : navigator.userAgent;
      const supplier = vendor !== null && vendor !== void 0 ? vendor : typeof navigator === "undefined" ? "" : navigator.vendor;
      return supplier === "Apple Computer, Inc." && /AppleWebKit\/605\.1\.15(?:\s|$)/.test(ua) && /Version\/27\.2(?:\s|$)/.test(ua) && /Safari\/\d+(?:\.\d+)*(?:\s|$)/.test(ua) && !/Chrome|Chromium|CriOS|Firefox|FxiOS|Edg|OPR|Opera|Android|SamsungBrowser/i.test(ua);
    } catch (_a) {
      return false;
    }
  }
  function sourceWebKitRatio(node) {
    var _a;
    try {
      if (!supportedSafari272())
        return 0;
      const owner = nodeProperty(node, "ownerDocument");
      const getter = (_a = Object.getOwnPropertyDescriptor(Document.prototype, "defaultView")) === null || _a === void 0 ? void 0 : _a.get;
      const view = owner && getter ? Reflect.apply(getter, owner, []) : null;
      const value2 = view && nativeRatioGetter ? Reflect.apply(nativeRatioGetter, view, []) : 0;
      return value2 === 1 || value2 === 2 || value2 === 3 ? value2 : 0;
    } catch (_b) {
      return 0;
    }
  }
  function hasLocalTransform(value2) {
    return [
      "transform",
      "translate",
      "scale",
      "rotate",
      "perspective",
      "offset-path"
    ].some((name) => !["", "none"].includes(value2(name))) || !["", "1", "normal"].includes(value2("zoom"));
  }
  function hasUniformSvgViewportScale(value2, geometry4, ratio, transform) {
    var _a;
    const width = value2("width");
    const height = value2("height");
    const individualScale = value2("scale");
    const matrix = transform ? new DOMMatrixReadOnly(transform) : void 0;
    if (matrix && (!matrix.is2D || matrix.a !== matrix.d || matrix.b !== 0 || matrix.c !== 0 || matrix.e !== 0 || matrix.f !== 0 || !["", "none"].includes(individualScale)))
      return false;
    const scale = (_a = matrix === null || matrix === void 0 ? void 0 : matrix.a) !== null && _a !== void 0 ? _a : Number(individualScale);
    return Number.isFinite(scale) && scale > 1 && ["0px 0px", "0px 0px 0px"].includes(value2("transform-origin")) && !hasLocalTransform((name) => name === "scale" || name === "transform" ? "none" : value2(name)) && value2("display") === "block" && value2("position") === "absolute" && value2("overflow-x") === "hidden" && value2("overflow-y") === "hidden" && width.endsWith("px") && height.endsWith("px") && parseFloat(width) * scale === geometry4[2] && parseFloat(height) * scale === geometry4[3] && geometry4.every((axis) => Number.isInteger(axis * ratio * 2));
  }
  function hasUntransformedAncestors(node, picture) {
    const getStyle = readDOMMethod(window, "getComputedStyle");
    const scrollingRoot = document.scrollingElement;
    let ancestor = node;
    while (ancestor) {
      const style = getStyle(ancestor);
      const value2 = readDOMMethod(style, "getPropertyValue");
      const viewportOverflow2 = ancestor === scrollingRoot && ancestor === document.documentElement;
      if (elementProperty(ancestor, "assignedSlot") || elementProperty(ancestor, "namespaceURI") !== "http://www.w3.org/1999/xhtml" || hasLocalTransform(value2) || picture && (!["", "1"].includes(value2("opacity")) || !["", "normal"].includes(value2("mix-blend-mode")) || !["", "auto"].includes(value2("clip")) || [
        "filter",
        "backdrop-filter",
        "clip-path",
        "mask-image",
        "mask-border-source"
      ].some((property3) => !["", "none"].includes(value2(property3)))) || ["overflow-x", "overflow-y"].some((name) => {
        const overflow = value2(name);
        return overflow !== "visible" && !(viewportOverflow2 && ["auto", "scroll"].includes(overflow));
      }))
        return false;
      ancestor = nodeProperty(ancestor, "parentElement");
    }
    return true;
  }
  function sourceWebKitSVGShapeGrid(root, width, height, ratio) {
    if (ratio !== 2 && ratio !== 3 || readDOMProperty(root, "namespaceURI") !== "http://www.w3.org/1999/xhtml" || readDOMProperty(root, "localName") !== "div" || nodeRoot(root) !== document || window !== window.top)
      return void 0;
    const touchCallout = CSS.supports("-webkit-touch-callout", "none");
    const desktop = ratio === 2 && navigator.platform.startsWith("Mac") && !touchCallout;
    const iPhone = ratio === 3 && navigator.platform === "iPhone" && touchCallout;
    if (!desktop && !iPhone)
      return void 0;
    try {
      const children = Array.from(readDOMProperty(root, "children"));
      if (!children.length || children.length > 64 || children.some((element) => readDOMProperty(element, "namespaceURI") !== "http://www.w3.org/2000/svg" || readDOMProperty(element, "localName") !== "svg" || readDOMMethod(element, "querySelector")("text,foreignObject")) || Array.from(readDOMProperty(root, "childNodes")).some((node) => {
        var _a;
        return readDOMProperty(node, "nodeType") === Node.TEXT_NODE && ((_a = readDOMProperty(node, "textContent")) === null || _a === void 0 ? void 0 : _a.trim());
      }))
        return void 0;
      const viewport = window.visualViewport;
      if (!viewport || viewport.scale !== 1 || viewport.offsetLeft !== 0 || viewport.offsetTop !== 0 || !hasUntransformedAncestors(root, true))
        return void 0;
      const bounds = readDOMMethod(root, "getBoundingClientRect")();
      const { left, top } = bounds;
      const x = left * ratio % 1;
      const y = top * ratio % 1;
      const fractional = x !== 0 || y !== 0;
      const onLayoutGrid = (offset) => Number.isInteger(offset * 64);
      const canUsePrivateViewport = desktop && [width, height].every(Number.isInteger) && [left, top].every(onLayoutGrid);
      if (fractional && !canUsePrivateViewport)
        return void 0;
      const onGrid = (offset) => Number.isInteger(offset * ratio);
      let childrenNeedPrivateViewport = false;
      let shapeTransform;
      const valid = bounds.width === width && bounds.height === height && bounds.left >= 0 && bounds.top >= 0 && bounds.right <= viewport.width && bounds.bottom <= viewport.height && [bounds.width, bounds.height].every(onGrid) && children.every((element) => {
        const rect = readDOMMethod(element, "getBoundingClientRect")();
        const svg = element;
        const matrix = readDOMMethod(svg, "getScreenCTM")();
        if (!matrix || !(matrix.a > 0 && matrix.d > 0) || matrix.b !== 0 || matrix.c !== 0)
          return false;
        const geometry4 = [
          rect.left - left,
          rect.top - top,
          rect.width,
          rect.height
        ];
        const aligned = geometry4.every(onGrid);
        const scaled = matrix.a !== 1 || matrix.d !== 1;
        const needsViewBox = scaled || !onGrid(matrix.e - rect.left) || !onGrid(matrix.f - rect.top);
        if (needsViewBox) {
          if (!canUsePrivateViewport)
            return false;
          const viewBox = readDOMProperty(readDOMProperty(svg, "viewBox"), "baseVal");
          if (!(viewBox.width > 0 && viewBox.height > 0) || ![viewBox.x, viewBox.y, viewBox.width, viewBox.height].every(onLayoutGrid))
            return false;
          const widthScale = rect.width / viewBox.width;
          const heightScale = rect.height / viewBox.height;
          let scaleX = widthScale;
          let scaleY = heightScale;
          let offsetX = 0;
          let offsetY = 0;
          if (widthScale !== heightScale) {
            const aspect = readDOMProperty(readDOMProperty(svg, "preserveAspectRatio"), "baseVal");
            const align = readDOMProperty(aspect, "align");
            const mode = readDOMProperty(aspect, "meetOrSlice");
            const { SVG_MEETORSLICE_MEET, SVG_MEETORSLICE_SLICE } = SVGPreserveAspectRatio;
            if (align >= SVGPreserveAspectRatio.SVG_PRESERVEASPECTRATIO_XMINYMIN && align <= SVGPreserveAspectRatio.SVG_PRESERVEASPECTRATIO_XMAXYMAX && (mode === SVG_MEETORSLICE_MEET || mode === SVG_MEETORSLICE_SLICE)) {
              const scale = mode === SVG_MEETORSLICE_MEET ? Math.min(widthScale, heightScale) : Math.max(widthScale, heightScale);
              scaleX = scale;
              scaleY = scale;
              const alignment = align - SVGPreserveAspectRatio.SVG_PRESERVEASPECTRATIO_XMINYMIN;
              if (scale !== widthScale)
                offsetX = (rect.width / scale - viewBox.width) * (alignment % 3) / 2;
              if (scale !== heightScale)
                offsetY = (rect.height / scale - viewBox.height) * Math.floor(alignment / 3) / 2;
            }
          }
          if (matrix.a !== scaleX || matrix.d !== scaleY || matrix.e !== rect.left + (offsetX - viewBox.x) * scaleX || matrix.f !== rect.top + (offsetY - viewBox.y) * scaleY)
            return false;
          if (scaled || scaleX !== widthScale || scaleY !== heightScale) {
            const style = readDOMMethod(window, "getComputedStyle")(svg);
            const value2 = readDOMMethod(style, "getPropertyValue");
            const transform = value2("transform");
            const matrix2 = transform === "none" ? "" : transform;
            if (readDOMMethod(svg, "hasAttribute")("transform") || hasLocalTransform(value2) && (fractional || matrix2 !== "" && children.length !== 1 || !hasUniformSvgViewportScale(value2, geometry4, ratio, matrix2)))
              return false;
            if (matrix2)
              shapeTransform = matrix2;
          }
        }
        childrenNeedPrivateViewport || (childrenNeedPrivateViewport = !aligned || needsViewBox);
        return rect.left >= bounds.left && rect.top >= bounds.top && rect.right <= bounds.right && rect.bottom <= bounds.bottom && (aligned || canUsePrivateViewport && geometry4.every(onLayoutGrid));
      });
      if (!valid)
        return void 0;
      if (!childrenNeedPrivateViewport)
        return { x, y };
      return Object.assign({
        x,
        y,
        svgShapeViewport: true
      }, shapeTransform && { svgShapeTransform: shapeTransform });
    } catch (_a) {
      return void 0;
    }
  }
  function alignedPictureBitmapSize(picture, rect, ratio) {
    const bitmap = elementProperty(picture, "lastElementChild");
    if (!bitmap || elementProperty(bitmap, "localName") !== "img" || !readDOMProperty(bitmap, "complete") || Array.from(readDOMProperty(picture, "children")).some((child) => elementProperty(child, "localName") === "source" && Array.from(readDOMMethod(child, "getClientRects")()).some((bounds) => bounds.width !== 0 || bounds.height !== 0)))
      return;
    const bitmapRect = readDOMMethod(bitmap, "getBoundingClientRect")();
    if (bitmapRect.left !== rect.left || bitmapRect.top !== rect.top || bitmapRect.width !== rect.width || bitmapRect.height !== rect.height)
      return;
    if (!hasUntransformedAncestors(picture, true))
      return;
    return {
      width: readDOMProperty(bitmap, "naturalWidth") * ratio,
      height: readDOMProperty(bitmap, "naturalHeight") * ratio
    };
  }
  function webKitAutoObjectPosition(image) {
    try {
      const style = readDOMMethod(window, "getComputedStyle")(image);
      if (readDOMProperty(style, "objectFit") !== "none")
        return;
      const serialized = readDOMProperty(style, "objectPosition");
      const parts2 = serialized.split(" ");
      if (parts2.length !== 2 || !parts2.every((part) => /^-?\d+(?:\.\d+)?(?:px|%)$/.test(part)))
        return;
      const list = readDOMMethod(style, "getPropertyCSSValue")("object-position");
      if (!list || readDOMProperty(list, "length") !== 2)
        return;
      const item = readDOMMethod(list, "item");
      const readAxis = (index) => {
        const primitive = item(index);
        const unit = parts2[index].endsWith("%") ? 2 : 5;
        if (!primitive || readDOMProperty(primitive, "primitiveType") !== unit)
          return;
        const value2 = readDOMMethod(primitive, "getFloatValue")(unit);
        return Number.isFinite(value2) ? value2 : void 0;
      };
      const x = readAxis(0);
      const y = readAxis(1);
      if (x !== void 0 && y !== void 0)
        return { serialized, values: [x, y] };
    } catch (_a) {
    }
    return void 0;
  }
  function sourceWebKitImagePhase(image, width, height, ratio, observeAutoPosition = true) {
    try {
      const name = elementProperty(image, "localName");
      const picture = name === "picture";
      const child = ratio === 2 && name === "div" && readDOMProperty(image, "childElementCount") === 1 ? readDOMProperty(image, "firstElementChild") : void 0;
      const autoImage = child && elementProperty(child, "localName") === "img" && readDOMProperty(child, "complete") && readDOMProperty(child, "loading") === "lazy" && /^\s*auto(?:\s*,|\s*$)/i.test(readDOMProperty(child, "sizes"));
      const layer = ratio === 2 && name === "div" && readDOMMethod(image, "querySelector")(":scope > div > picture");
      if (ratio !== 2 && ratio !== 3 || ![width, height].every((size) => size > 0 && Number.isInteger(size)) || name !== "img" && !picture && !layer && !autoImage || !navigator.platform.startsWith("Mac") || CSS.supports("-webkit-touch-callout", "none") || nodeRoot(image) !== document || window !== window.top || // Scrolling by whole device pixels preserves the viewport phase.
      ![window.scrollX, window.scrollY].every((offset) => Number.isInteger(offset * ratio)))
        return;
      const viewport = window.visualViewport;
      if (!viewport || viewport.scale !== 1 || viewport.offsetLeft !== 0 || viewport.offsetTop !== 0)
        return;
      const rect = Reflect.apply(readDOMProperty(Element.prototype, "getBoundingClientRect"), image, []);
      if (rect.width !== width || rect.height !== height || rect.left < 0 || rect.top < 0 || rect.right > viewport.width || rect.bottom > viewport.height || // WebKit positions an untransformed element in 1/64 CSS-pixel units.
      ![rect.left, rect.top].every((coordinate) => Number.isInteger(coordinate * 64)))
        return;
      const x = rect.left * ratio % 1;
      const y = rect.top * ratio % 1;
      const aligned = x === 0 && y === 0;
      if (picture || layer || autoImage ? !aligned : aligned)
        return;
      if (autoImage && child) {
        const childRect = readDOMMethod(child, "getBoundingClientRect")();
        if (childRect.left === rect.left && childRect.top === rect.top && childRect.right <= rect.right && childRect.bottom <= rect.bottom && hasUntransformedAncestors(image, true)) {
          const autoObjectPosition = observeAutoPosition && supportedSafari272() ? webKitAutoObjectPosition(child) : void 0;
          return Object.assign({
            x,
            y,
            alignedAutoImage: true
          }, autoObjectPosition ? { autoObjectPosition } : {});
        }
        return;
      }
      if (layer) {
        if (document.fullscreenElement || !hasUntransformedAncestors(image, true))
          return;
        const pictureLayer = observePictureLayer(image, rect, ratio);
        return pictureLayer && { x, y, pictureLayer };
      }
      if (!picture)
        return hasUntransformedAncestors(image, false) ? { x, y } : void 0;
      const alignedPicture = alignedPictureBitmapSize(image, rect, ratio);
      return alignedPicture && { x, y, alignedPicture };
    } catch (_a) {
    }
    return void 0;
  }
  var outcomes = /* @__PURE__ */ new Map();
  var pending = /* @__PURE__ */ new Map();
  function probeSource(ratio, dense) {
    const edge = dense ? 4 * ratio : 4;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${edge}" height="${edge}" viewBox="0 0 ${edge} ${edge}" data-hti-grid-probe="${dense ? "candidate" : "baseline"}"><foreignObject width="${edge}" height="${edge}"><div xmlns="http://www.w3.org/1999/xhtml" style="position:relative;width:4px;height:4px;margin:0;padding:0;border:0;background:white;zoom:${dense ? ratio : 1}"><div style="position:absolute;left:.5px;top:.5px;width:1px;height:1px;background:blue"></div></div></foreignObject></svg>`;
  }
  function probePixels(ratio, dense) {
    return new Promise((resolve) => {
      const image = new Image();
      const canvas = document.createElement("canvas");
      const edge = 4 * ratio;
      canvas.width = canvas.height = edge;
      let settled = false;
      const finish = (value2) => {
        if (settled)
          return;
        settled = true;
        clearTimeout(timer);
        image.onload = image.onerror = null;
        try {
          image.removeAttribute("src");
          canvas.width = canvas.height = 0;
        } catch (_a) {
        }
        resolve(value2);
      };
      const timer = setTimeout(() => finish(), 1e3);
      image.crossOrigin = "anonymous";
      image.decoding = "sync";
      image.onerror = () => finish();
      image.onload = () => {
        Promise.resolve().then(() => image.decode()).then(() => {
          if (settled)
            return;
          try {
            const context = canvas.getContext("2d", {
              alpha: false,
              willReadFrequently: true
            });
            if (!context || image.naturalWidth !== (dense ? edge : 4) || image.naturalHeight !== (dense ? edge : 4))
              return finish();
            context.drawImage(image, 0, 0, edge, edge);
            finish(context.getImageData(0, 0, edge, edge).data);
          } catch (_a) {
            finish();
          }
        }, () => finish());
      };
      try {
        image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(probeSource(ratio, dense));
      } catch (_a) {
        finish();
      }
    });
  }
  function matchesNativeGrid(data, ratio) {
    const start = ratio === 2 ? 1 : 2;
    const edge = 4 * ratio;
    if (data.length !== edge * edge * 4)
      return false;
    for (let y = 0; y < edge; y += 1) {
      for (let x = 0; x < edge; x += 1) {
        const blue = x >= start && x < start + ratio && y >= start && y < start + ratio;
        const i = 4 * (y * edge + x);
        if (data[i] !== (blue ? 0 : 255) || data[i + 1] !== (blue ? 0 : 255) || data[i + 2] !== 255 || data[i + 3] !== 255)
          return false;
      }
    }
    return true;
  }
  function useWebKitGrid(ratio) {
    if (!supportedSafari272() || ratio !== 2 && ratio !== 3)
      return Promise.resolve(false);
    if (outcomes.has(ratio))
      return Promise.resolve(outcomes.get(ratio));
    const active = pending.get(ratio);
    if (active)
      return active;
    const result = (async () => {
      const baseline = await probePixels(ratio, false);
      if (!baseline)
        return void 0;
      if (matchesNativeGrid(baseline, ratio))
        return false;
      const candidate = await probePixels(ratio, true);
      return candidate ? matchesNativeGrid(candidate, ratio) : void 0;
    })().catch(() => void 0).then((value2) => {
      if (value2 !== void 0)
        outcomes.set(ratio, value2);
      return value2;
    }).finally(() => pending.delete(ratio));
    pending.set(ratio, result);
    return result;
  }

  // node_modules/html-to-image/es/svg-external-use-paint.js
  var namespace3 = "http://www.w3.org/2000/svg";
  async function detectCrossFileSVGUse(document2, check) {
    const view = readDOMProperty(document2, "defaultView");
    if (!view || readDOMProperty(view, "innerWidth") < 80 || readDOMProperty(view, "innerHeight") < 12)
      return void 0;
    const svgBlob = (children) => URL.createObjectURL(new Blob([`<svg xmlns="${namespace3}">${children}</svg>`], {
      type: "image/svg+xml"
    }));
    const leaf = '<g id="leaf"><rect width="5" height="12" fill="green"/></g>';
    const inner = svgBlob(leaf);
    const marker = (name, href) => `<g id="${name}"><rect width="2" height="12" fill="green"/><use x="11" href="${href}"/></g>`;
    const outer = svgBlob(leaf + marker("cross", inner + "#leaf") + marker("same", "#leaf") + marker("missing", inner + "#missing"));
    const root = readDOMMethod(document2, "createElementNS")(namespace3, "svg");
    try {
      readDOMMethod(root, "setAttribute")("style", "position:absolute;left:0;top:0;width:80px;height:12px");
      const slots = [
        outer + "#cross",
        outer + "#same",
        outer + "#missing",
        inner + "#leaf"
      ].map((href, index) => {
        const use = readDOMMethod(document2, "createElementNS")(namespace3, "use");
        readDOMMethod(use, "setAttribute")("href", href);
        readDOMMethod(use, "setAttribute")("x", String(index * 20));
        readDOMMethod(use, "setAttribute")("pointer-events", "visiblePainted");
        readDOMMethod(root, "append")(use);
        return use;
      });
      readDOMMethod(readDOMProperty(document2, "documentElement"), "append")(root);
      const hit = (slot, offset) => readDOMMethod(document2, "elementFromPoint")(slot * 20 + offset, 6) === slots[slot];
      const deadline = performance.now() + 1e3;
      let lastMissing = false;
      while (performance.now() < deadline) {
        check();
        const [cross, same, missing, direct] = slots.map((slot) => readDOMProperty(readDOMMethod(slot, "getBBox")(), "width"));
        const ready = same === 16 && missing === 2 && direct === 5 && hit(1, 14) && hit(2, 1) && !hit(2, 14) && hit(3, 2);
        if (ready && cross === 16 && hit(0, 14))
          return true;
        const nestedMissing = ready && cross === 2 && hit(0, 1) && !hit(0, 14);
        if (lastMissing && nestedMissing)
          return false;
        lastMissing = nestedMissing;
        await new Promise((resolve) => setTimeout(resolve, 16));
      }
      return void 0;
    } finally {
      readDOMMethod(root, "remove")();
      URL.revokeObjectURL(outer);
      URL.revokeObjectURL(inner);
    }
  }

  // node_modules/html-to-image/es/svg-fragment.js
  var controls = [
    ["k%E9", "#ff0000", "ascii"],
    ["k\xE9", "#00ff00", "isomorphic"],
    ["k\uFFFD", "#0000ff", "utf8"],
    ["%6B%E9", "#000000", "raw"]
  ];
  async function measureSVGFragmentDecoding(document2, options) {
    const definitions = controls.map(([id, fill]) => `<rect id="link-${id}" width="1" height="1" fill="${fill}"/><pattern id="paint-${id}" width="1" height="1" patternUnits="userSpaceOnUse"><rect width="1" height="1" fill="${fill}"/></pattern>`).join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="2" height="1"><defs>${definitions}</defs><use href="#link-%6B%E9"/><rect x="1" width="1" height="1" fill="url(#paint-%6B%E9)"/></svg>`;
    try {
      const image = await createImage("data:image/svg+xml," + encodeURIComponent(svg), options);
      const canvas = readDOMMethod(document2, "createElement")("canvas");
      writeDOMProperty(canvas, "width", 2);
      writeDOMProperty(canvas, "height", 1);
      const context = readDOMMethod(canvas, "getContext")("2d");
      if (!context)
        return {};
      readDOMMethod(context, "drawImage")(image, 0, 0);
      const { data } = readDOMMethod(context, "getImageData")(0, 0, 2, 1);
      const mode = (offset) => {
        var _a;
        if (data[offset + 3] !== 255)
          return void 0;
        const color = data.slice(offset, offset + 3).reduce((rgb, channel2) => rgb * 256 + channel2, 0);
        return (_a = controls.find(([, hex]) => Number.parseInt(hex.slice(1), 16) === color)) === null || _a === void 0 ? void 0 : _a[2];
      };
      return { link: mode(0), paint: mode(4) };
    } catch (_a) {
      return {};
    }
  }
  function decodeSVGFragment(fragment, authoredFragment, encoding, charset = "utf-8") {
    const unescape = (value2, escapes) => value2.replace(escapes, (_, hex) => String.fromCharCode(Number.parseInt(hex, 16)));
    if (authoredFragment !== void 0) {
      if (encoding === "ascii")
        return unescape(authoredFragment, /%([0-7][\da-f])/gi);
      if (encoding === "raw")
        return authoredFragment;
    }
    if (encoding === "utf8" || encoding === "ascii") {
      const bytes = unescape(fragment, /%([\da-f]{2})/gi);
      return new TextDecoder(encoding === "ascii" ? charset : "utf-8", {
        ignoreBOM: true
      }).decode(Uint8Array.from(bytes, (byte) => byte.charCodeAt(0)));
    }
    try {
      return decodeURIComponent(fragment.replace(/%(?![\da-f]{2})/gi, "%25"));
    } catch (_a) {
      if (encoding === "isomorphic")
        return unescape(fragment, /%([\da-f]{2})/gi);
      return void 0;
    }
  }
  function encodeLocalSVGFragment(id, escaped, encoding) {
    if (encoding === "raw")
      return id;
    if (encoding !== "ascii")
      return escaped;
    return Array.from(id, (character) => character.charCodeAt(0) < 128 ? encodeURIComponent(character) : character).join("");
  }

  // node_modules/html-to-image/es/svg-references.js
  var svgNamespace = "http://www.w3.org/2000/svg";
  var xlinkNamespace = "http://www.w3.org/1999/xlink";
  var xmlNamespace = "http://www.w3.org/XML/1998/namespace";
  var instancePaintProperties = ["color", "fill", "stroke"];
  var svgGeometryNames = /* @__PURE__ */ new Set([
    "circle",
    "ellipse",
    "line",
    "path",
    "polygon",
    "polyline",
    "rect"
  ]);
  function restoreSVGInstancePaint(original, copy) {
    const source = readDOMProperty(original, "style");
    const target = readDOMProperty(copy, "style");
    const getValue = readDOMMethod(source, "getPropertyValue");
    const getPriority = readDOMMethod(source, "getPropertyPriority");
    const set = readDOMMethod(target, "setProperty");
    const remove = readDOMMethod(target, "removeProperty");
    instancePaintProperties.forEach((name) => {
      const value2 = getValue(name);
      if (value2)
        set(name, value2, getPriority(name));
      else
        remove(name);
    });
  }
  function getSVGReference(node) {
    var _a, _b;
    return (_b = (_a = readDOMMethod(node, "getAttribute")("href")) !== null && _a !== void 0 ? _a : readDOMMethod(node, "getAttributeNS")(xlinkNamespace, "href")) !== null && _b !== void 0 ? _b : readDOMMethod(node, "getAttribute")("xlink:href");
  }
  function setSVGReference(node, value2) {
    readDOMMethod(node, "setAttribute")("href", value2);
    const legacy = readDOMMethod(node, "getAttributeNodeNS")(xlinkNamespace, "href") || readDOMMethod(node, "getAttributeNode")("xlink:href");
    if (legacy)
      writeDOMProperty(legacy, "value", value2);
  }
  var paintProperties = [
    "fill",
    "stroke",
    "filter",
    "clip-path",
    "mask",
    "marker",
    "marker-start",
    "marker-mid",
    "marker-end",
    "cursor",
    "background",
    "background-image",
    "mask-image",
    "-webkit-mask",
    "-webkit-mask-image"
  ];
  var paintPropertySet = new Set(paintProperties);
  var svgMotion = "animate,animateColor,animateMotion,animateTransform,set,discard";
  var definitionLinks = /* @__PURE__ */ new Set([
    "use",
    "linearGradient",
    "radialGradient",
    "pattern",
    "textPath",
    "mpath"
  ]);
  var SVGReferenceState = class {
    constructor(input) {
      this.closed = false;
      this.scopesOwned = /* @__PURE__ */ new Set();
      this.held = /* @__PURE__ */ new Set();
      this.abort = () => {
        var _a;
        return this.dispose({ error: (_a = this.signal) === null || _a === void 0 ? void 0 : _a.reason });
      };
      this.scopes = /* @__PURE__ */ new Map();
      this.external = /* @__PURE__ */ new Map();
      this.copies = /* @__PURE__ */ new Map();
      this.origins = /* @__PURE__ */ new WeakMap();
      this.aliases = /* @__PURE__ */ new Map();
      this.visited = /* @__PURE__ */ new WeakSet();
      this.primary = /* @__PURE__ */ new WeakSet();
      this.ids = /* @__PURE__ */ new Set();
      this.styledScopes = /* @__PURE__ */ new Map();
      this.fragmentRoots = /* @__PURE__ */ new WeakMap();
      this.activeUses = /* @__PURE__ */ new Map();
      this.input = input;
    }
    check() {
      if (this.closed)
        throw this.reason;
    }
    active() {
      this.check();
      return this.input;
    }
    get source() {
      return this.active().source;
    }
    get root() {
      return this.active().root;
    }
    get options() {
      return this.active().options;
    }
    get cloneLocal() {
      return this.active().cloneLocal;
    }
    watch(signal) {
      this.signal = signal;
      if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        this.abort();
      else
        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", this.abort, { once: true });
      this.check();
    }
    afterAwait(value2) {
      this.check();
      return value2;
    }
    ownScope(scope) {
      this.check();
      this.scopesOwned.add(scope);
      return scope;
    }
    scopeRoot(scope) {
      this.check();
      if (!scope.root)
        throw new Error("Missing active SVG scope root");
      return scope.root;
    }
    hold(input) {
      this.check();
      this.held.add(input);
      return input;
    }
    read(input) {
      this.check();
      if (!input.original || !input.scope)
        throw new Error("SVG reference callback finished");
      return input;
    }
    release(input) {
      input.original = void 0;
      input.scope = void 0;
      this.held.delete(input);
    }
    dispose(failure) {
      var _a, _b;
      if (this.closed)
        return this.cleanupFailure;
      this.closed = true;
      this.reason = failure ? failure.error : new DOMException("SVG reference operation finished", "AbortError");
      (_a = this.signal) === null || _a === void 0 ? void 0 : _a.removeEventListener("abort", this.abort);
      this.signal = void 0;
      try {
        (_b = this.styleEnvironment) === null || _b === void 0 ? void 0 : _b.dispose();
      } catch (error) {
        this.cleanupFailure = { error };
      }
      this.styleEnvironment = void 0;
      if (this.input) {
        this.input.source = void 0;
        this.input.root = void 0;
        this.input.options = void 0;
        this.input.cloneLocal = void 0;
      }
      this.input = void 0;
      this.held.forEach((input) => this.release(input));
      this.held.clear();
      this.scopesOwned.forEach((scope) => {
        var _a2;
        scope.root = void 0;
        (_a2 = scope.ids) === null || _a2 === void 0 ? void 0 : _a2.clear();
        scope.ids = void 0;
        scope.styleHost = void 0;
        scope.fragmentScope = void 0;
      });
      this.scopesOwned.clear();
      this.scopes.clear();
      this.external.clear();
      this.copies.clear();
      this.aliases.clear();
      this.ids.clear();
      this.styledScopes.clear();
      this.activeUses.clear();
      this.origins = /* @__PURE__ */ new WeakMap();
      this.visited = /* @__PURE__ */ new WeakSet();
      this.primary = /* @__PURE__ */ new WeakSet();
      this.fragmentRoots = /* @__PURE__ */ new WeakMap();
      this.sourceScope = void 0;
      this.targetDocument = void 0;
      this.definitions = void 0;
      this.stylePolicy = void 0;
      this.fragmentDecoding = void 0;
      this.stylesheetPaintPolicy = void 0;
      this.directPatternPaint = void 0;
      this.crossFileUsePaint = void 0;
      this.externalSetPaint = void 0;
      this.pageStyles = void 0;
      return this.cleanupFailure;
    }
  };
  async function embedSVGReferences(source, root, options, cloneLocal) {
    if (readDOMProperty(root, "namespaceURI") !== svgNamespace && !readDOMMethod(root, "matches")('[style*="url("]') && !readDOMMethod(root, "querySelector")('svg,[style*="url("]'))
      return;
    const state = new SVGReferenceState({ source, root, options, cloneLocal });
    let failure;
    let cleanup;
    try {
      await runSVGReferences(state);
    } catch (error) {
      failure = { error };
      throw error;
    } finally {
      cleanup = state.dispose(failure);
    }
    if (cleanup)
      throw cleanup.error;
  }
  async function runSVGReferences(state) {
    var _a;
    const task = getTask(state.options);
    const loader = getResourceLoader(state.options);
    const loadedFontFamilies = [];
    (_a = readOptionalDOMMethod(readDOMProperty(readDOMProperty(state.source, "ownerDocument"), "fonts"), "forEach")) === null || _a === void 0 ? void 0 : _a((font) => {
      state.check();
      if (readDOMProperty(font, "status") === "loaded")
        loadedFontFamilies.push(readDOMProperty(font, "family"));
    });
    state.targetDocument = readDOMProperty(state.root, "ownerDocument");
    state.pageStyles = snapshotSVGPageStyles(readDOMProperty(state.source, "ownerDocument"), (resource, error) => {
      state.check();
      return loader.reportFailure(resource, "stylesheet", error, "omit", {
        prefix: "Unable to read native page CSS for an external SVG: "
      });
    });
    state.styleEnvironment = createSVGStyleEnvironment(readDOMProperty(state.source, "ownerDocument"), task === null || task === void 0 ? void 0 : task.context.signal);
    state.watch(task === null || task === void 0 ? void 0 : task.context.signal);
    let fragmentSequence = 0;
    const fragmentKey = (scope) => {
      state.check();
      if (!scope)
        return 0;
      let key = state.fragmentRoots.get(state.scopeRoot(scope));
      if (!key) {
        key = ++fragmentSequence;
        state.fragmentRoots.set(state.scopeRoot(scope), key);
      }
      return key;
    };
    const nativeInstance = (instance, value2) => {
      state.check();
      const original = task === null || task === void 0 ? void 0 : task.getCloneSource(instance);
      if (!original || !readDOMProperty(original, "isConnected") || readDOMProperty(original, "localName") !== "use")
        return false;
      try {
        const href = getSVGReference(original);
        if (href == null || new URL(href, readDOMProperty(original, "baseURI")).href !== new URL(value2, readDOMProperty(original, "baseURI")).href)
          return false;
        const box = readDOMMethod(original, "getBBox")();
        return readDOMProperty(box, "width") > 0 || readDOMProperty(box, "height") > 0;
      } catch (_a2) {
        return false;
      }
    };
    const nativeStylePolicy = () => {
      state.check();
      state.stylePolicy || (state.stylePolicy = state.styleEnvironment.measurePolicy(() => {
        state.check();
        return task === null || task === void 0 ? void 0 : task.check();
      }, (error) => {
        state.check();
        loader.reportFailure("external-svg-style-import-probe", "stylesheet", error, "preserve", {
          prefix: "Native SVG import capabilities could not be measured; retaining the measured base stylesheet scope: "
        });
      }, (error) => {
        state.check();
        loader.reportFailure("external-svg-fragment-scope-probe", "image", error, "preserve", {
          prefix: "Native SVG fragment scope could not be measured; retaining existing fragment definitions: "
        });
      }, (error) => {
        state.check();
        loader.reportFailure("external-svg-relative-paint-base-probe", "image", error, "preserve", {
          prefix: "Native SVG relative paint base could not be measured; retaining existing URLs: "
        });
      }, true).catch((error) => {
        state.check();
        task === null || task === void 0 ? void 0 : task.check();
        loader.reportFailure("external-svg-style-probe", "stylesheet", error, "preserve", {
          prefix: "Native SVG stylesheet scope could not be measured; retaining existing definition styles: "
        });
        return void 0;
      }));
      return state.stylePolicy;
    };
    const nativeStylesheetPaintPolicy = () => {
      state.check();
      state.stylesheetPaintPolicy || (state.stylesheetPaintPolicy = (async () => {
        const probe = createSVGStyleEnvironment(readDOMProperty(state.source, "ownerDocument"), task === null || task === void 0 ? void 0 : task.context.signal, false);
        try {
          const document2 = state.afterAwait(await probe.getDocument(true));
          return state.afterAwait(await detectStylesheetPaint(document2, () => state.check(), task === null || task === void 0 ? void 0 : task.context.signal));
        } finally {
          probe.dispose();
        }
      })().catch((error) => {
        state.check();
        loader.reportFailure("external-svg-stylesheet-paint-probe", "image", error, "preserve", {
          prefix: "Native SVG stylesheet paint could not be measured; retaining existing URLs: "
        });
        return void 0;
      }));
      return state.stylesheetPaintPolicy;
    };
    const nativeDirectPatternPaint = () => {
      var _a2;
      state.check();
      (_a2 = state.directPatternPaint) !== null && _a2 !== void 0 ? _a2 : state.directPatternPaint = (async () => {
        const probe = createSVGStyleEnvironment(readDOMProperty(state.source, "ownerDocument"), task === null || task === void 0 ? void 0 : task.context.signal, false);
        try {
          const document2 = state.afterAwait(await probe.getDocument(true));
          return state.afterAwait(await detectDirectSVGPatternPaint(document2, () => state.check()));
        } finally {
          probe.dispose();
        }
      })().catch(() => {
        state.check();
        return void 0;
      });
      return state.directPatternPaint;
    };
    const nativeCrossFileUsePaint = () => {
      var _a2;
      state.check();
      (_a2 = state.crossFileUsePaint) !== null && _a2 !== void 0 ? _a2 : state.crossFileUsePaint = (async () => {
        const probe = createSVGStyleEnvironment(readDOMProperty(state.source, "ownerDocument"), task === null || task === void 0 ? void 0 : task.context.signal, false);
        try {
          const document2 = state.afterAwait(await probe.getDocument(true));
          return state.afterAwait(await detectCrossFileSVGUse(document2, () => state.check()));
        } finally {
          probe.dispose();
        }
      })().catch(() => {
        state.check();
        return void 0;
      });
      return state.crossFileUsePaint;
    };
    const withoutHash = (value2) => {
      state.check();
      const url = new URL(value2);
      url.hash = "";
      return url.href;
    };
    const localScope = (node) => {
      state.check();
      const document2 = readDOMProperty(node, "ownerDocument");
      const tree = readDOMMethod(node, "getRootNode")();
      const root = hasDOMProperty("querySelectorAll", tree) ? tree : document2;
      let scope = state.scopes.get(root);
      if (!scope) {
        scope = {
          root,
          url: withoutHash(readDOMProperty(document2, "URL")),
          external: false
        };
        state.scopes.set(root, state.ownScope(scope));
      }
      return scope;
    };
    const find = (scope, id) => {
      state.check();
      if (!scope.ids) {
        scope.ids = /* @__PURE__ */ new Map();
        const nodes = copyDOMCollection(readDOMMethod(state.scopeRoot(scope), "querySelectorAll")("[id]"));
        if (readDOMProperty(state.scopeRoot(scope), "nodeType") === Node.ELEMENT_NODE)
          nodes.unshift(state.scopeRoot(scope));
        nodes.forEach((node) => {
          state.check();
          if (readDOMProperty(node, "id") && !scope.ids.has(readDOMProperty(node, "id")))
            scope.ids.set(readDOMProperty(node, "id"), node);
        });
      }
      return scope.ids.get(id);
    };
    state.sourceScope = localScope(state.source);
    [
      state.root,
      ...copyDOMCollection(readDOMMethod(state.root, "querySelectorAll")("*"))
    ].forEach((node) => {
      state.check();
      state.primary.add(node);
      if (readDOMProperty(node, "id"))
        state.ids.add(readDOMProperty(node, "id"));
      const original = task === null || task === void 0 ? void 0 : task.getCloneSource(node);
      if (original) {
        state.copies.set(original, node);
        state.origins.set(node, { source: original, scope: localScope(original) });
      }
    });
    const append = (node) => {
      state.check();
      if (!state.definitions) {
        const holder = readDOMMethod(state.targetDocument, "createElementNS")(svgNamespace, "svg");
        readDOMMethod(holder, "setAttribute")("width", "0");
        readDOMMethod(holder, "setAttribute")("height", "0");
        writeDOMProperty(readDOMProperty(holder, "style"), "cssText", "position:absolute;overflow:hidden");
        state.definitions = readDOMMethod(state.targetDocument, "createElementNS")(svgNamespace, "defs");
        readDOMMethod(holder, "append")(state.definitions);
        readDOMMethod(state.root, "append")(holder);
      }
      readDOMMethod(state.definitions, "append")(node);
    };
    const privateId = () => {
      state.check();
      let id = uuid();
      while (state.ids.has(id))
        id = uuid();
      state.ids.add(id);
      return id;
    };
    const baseFor = (node, scope) => {
      state.check();
      if (!scope.external)
        return readDOMProperty(node, "baseURI");
      const ancestors = [];
      for (let current = node; current; current = readDOMProperty(current, "parentElement"))
        ancestors.unshift(current);
      return ancestors.reduce((base, current) => {
        state.check();
        const value2 = readDOMMethod(current, "getAttributeNS")(xmlNamespace, "base");
        return value2 ? new URL(value2, base).href : base;
      }, scope.url);
    };
    const loadScope = (url) => {
      state.check();
      let pending2 = state.external.get(url);
      if (!pending2) {
        pending2 = (async () => {
          state.check();
          const blob = state.afterAwait(await loader.load(url, "image", getMimeType(url)));
          const finalURL = loader.responseURL(url, "image", getMimeType(url));
          const document2 = new DOMParser().parseFromString(state.afterAwait(await blob.text()), "image/svg+xml");
          if (readDOMMethod(document2, "querySelector")("parsererror") || readDOMProperty(readDOMProperty(document2, "documentElement"), "namespaceURI") !== svgNamespace)
            throw new Error(`Invalid SVG resource: ${url}`);
          if (!state.external.has(finalURL))
            state.external.set(finalURL, pending2);
          return state.ownScope({
            root: document2,
            url: finalURL,
            external: true,
            custom: loader.isCustomResponse(url, "image", getMimeType(url))
          });
        })();
        state.external.set(url, pending2);
      }
      return pending2;
    };
    const nativeExternalSetPaint = () => {
      state.check();
      state.externalSetPaint || (state.externalSetPaint = (async () => {
        const probe = createSVGStyleEnvironment(readDOMProperty(state.source, "ownerDocument"), task === null || task === void 0 ? void 0 : task.context.signal);
        try {
          const measure = state.afterAwait(await probe.getDocument(true));
          const appliesExternalSet = state.afterAwait(await detectExternalConstantFillSet(measure, () => state.check(), task === null || task === void 0 ? void 0 : task.context.signal));
          if (appliesExternalSet)
            return void 0;
          return svgIgnoresDashedClickTiming(measure) ? "ignores-dashed-click" : "constant";
        } finally {
          probe.dispose();
        }
      })().catch((error) => {
        state.check();
        loader.reportFailure("external-svg-constant-fill-set-probe", "image", error, "preserve", { prefix: "Native SVG constant-set paint could not be measured: " });
        return void 0;
      }));
      return state.externalSetPaint;
    };
    const mayUseInactiveFill = (original, scope) => {
      var _a2;
      return scope.external && ((_a2 = scope.stylePolicy) === null || _a2 === void 0 ? void 0 : _a2.relativePaint) === "file" && supportedSafari272() && !CSS.supports("-webkit-touch-callout", "none") && hasExternalConstantFillSet(original, state.scopeRoot(scope));
    };
    const inactiveFillDependenciesSafe = async (original, scope) => {
      const dependencies = /* @__PURE__ */ new Map();
      const nodes = [
        original,
        ...copyDOMCollection(readDOMMethod(original, "querySelectorAll")("*"))
      ];
      let valid = true;
      nodes.forEach((node) => {
        const inline2 = readDOMProperty(node, "style");
        const value2 = readDOMMethod(inline2, "getPropertyValue")("fill") || readDOMMethod(node, "getAttribute")("fill") || "";
        rewriteSVGStyleURLs(value2, (reference2) => {
          if (reference2.startsWith("#"))
            return void 0;
          try {
            const target = new URL(reference2, baseFor(node, scope));
            const id = decodeSVGFragment(target.hash.slice(1));
            if (!id) {
              valid = false;
              return void 0;
            }
            target.hash = "";
            let ids = dependencies.get(target.href);
            if (!ids) {
              ids = /* @__PURE__ */ new Set();
              dependencies.set(target.href, ids);
            }
            ids.add(id);
          } catch (_a2) {
            valid = false;
          }
          return void 0;
        });
      });
      if (!valid || dependencies.size === 0)
        return false;
      const patternSets = state.afterAwait(await nativeExternalSetPaint());
      if (!patternSets)
        return false;
      const qualified = state.afterAwait(await Promise.all(Array.from(dependencies, async ([url, ids]) => {
        try {
          const dependency = url === scope.url ? scope : state.afterAwait(await loadScope(url));
          const isolatedHTTPDocument = dependency !== scope && !scope.custom && !dependency.custom && /^https?:/.test(scope.url) && /^https?:/.test(dependency.url) && new URL(dependency.url).origin === new URL(scope.url).origin;
          return Array.from(ids).every((id) => {
            state.check();
            const paint2 = dependency === scope ? find(scope, id) : state.scopeRoot(dependency);
            if (!paint2)
              return false;
            const type = readDOMProperty(paint2, "nodeType");
            return (type === Node.DOCUMENT_NODE || type === Node.ELEMENT_NODE) && safeConstantFillDependency(paint2, id, patternSets, isolatedHTTPDocument);
          });
        } catch (error) {
          state.check();
          task === null || task === void 0 ? void 0 : task.check();
          if (error instanceof ResourceResolverError)
            throw error;
          return false;
        }
      })));
      return qualified.every(Boolean);
    };
    let instancePaintRules;
    const pageInstancePaintRules = () => {
      var _a2;
      if (instancePaintRules)
        return instancePaintRules;
      if (!((_a2 = state.pageStyles) === null || _a2 === void 0 ? void 0 : _a2.complete))
        return instancePaintProperties;
      const css = state.pageStyles();
      instancePaintRules = [];
      if (css.trim()) {
        try {
          const sheet = new CSSStyleSheet();
          readDOMMethod(sheet, "replaceSync")(css);
          const rules = relativePaintRules(sheet, instancePaintProperties);
          instancePaintRules = rules.unknown ? instancePaintProperties : rules.normal;
        } catch (_b) {
          instancePaintRules = instancePaintProperties;
        }
      }
      return instancePaintRules;
    };
    const canPreserveInstancePaint = (definition, scope) => {
      var _a2, _b;
      if (scope.external || readDOMProperty(definition, "localName") !== "symbol" || state.scopeRoot(scope) !== readDOMProperty(definition, "ownerDocument") || !((_a2 = state.pageStyles) === null || _a2 === void 0 ? void 0 : _a2.complete) || readDOMMethod(definition, "querySelector")(svgMotion) || ((_b = readOptionalDOMMethod(definition, "getAnimations")) === null || _b === void 0 ? void 0 : _b({ subtree: true }).length))
        return false;
      const nodes = [
        definition,
        ...copyDOMCollection(readDOMMethod(definition, "querySelectorAll")("*"))
      ];
      let usesCurrentColor = false;
      for (let index = 0; index < nodes.length; index += 1) {
        const node = nodes[index];
        if (readDOMProperty(node, "namespaceURI") !== svgNamespace)
          return false;
        const get2 = readDOMMethod(readDOMProperty(node, "style"), "getPropertyValue");
        if (get2("all"))
          return false;
        usesCurrentColor || (usesCurrentColor = ["fill", "stroke"].some((name) => {
          const paint2 = get2(name) || readDOMMethod(node, "getAttribute")(name);
          return paint2 != null && /^currentcolor$/i.test(paint2.trim());
        }));
      }
      if (!usesCurrentColor)
        return false;
      return pageInstancePaintRules().length === 0;
    };
    let hasSVGAnimation;
    const checkedCapturedPaint = /* @__PURE__ */ new WeakSet();
    const restoreCapturedInstancePaint = (original, copy, scope) => {
      var _a2;
      if (!task || !svgGeometryNames.has(readDOMProperty(original, "localName")))
        return;
      if (checkedCapturedPaint.has(original))
        return;
      checkedCapturedPaint.add(original);
      const { options } = state;
      const document2 = readDOMProperty(original, "ownerDocument");
      if (scope.external || state.scopeRoot(scope) !== document2 || readDOMProperty(state.source, "ownerDocument") !== document2 || options.stylePropertiesForNode || options.includeStyleProperties || options.onCloneNode || options.onClone || ((_a2 = options.plugins) === null || _a2 === void 0 ? void 0 : _a2.some(({ transformClone }) => transformClone)) || !hasDOMProperty("getAnimations", original) || readDOMMethod(original, "getAnimations")().length)
        return;
      const parent = readDOMProperty(copy, "parentElement");
      if (!parent || task.getCloneSource(parent) !== readDOMProperty(original, "parentElement"))
        return;
      const rules = pageInstancePaintRules();
      if (rules.length === instancePaintProperties.length)
        return;
      hasSVGAnimation !== null && hasSVGAnimation !== void 0 ? hasSVGAnimation : hasSVGAnimation = Boolean(readDOMMethod(document2, "querySelector")(svgMotion));
      if (hasSVGAnimation)
        return;
      const source = readDOMProperty(original, "style");
      const target = readDOMProperty(copy, "style");
      const parentStyle = readDOMProperty(parent, "style");
      const getSource = readDOMMethod(source, "getPropertyValue");
      if (!parentStyle || getSource("all"))
        return;
      const getTarget = readDOMMethod(target, "getPropertyValue");
      const getParent = readDOMMethod(parentStyle, "getPropertyValue");
      const hasAttribute = readDOMMethod(original, "hasAttribute");
      instancePaintProperties.forEach((name) => {
        if (!rules.includes(name) && !hasAttribute(name) && !getSource(name) && getTarget(name) === getParent(name))
          readDOMMethod(target, "removeProperty")(name);
      });
    };
    const copyDefinition = async (original, scope, fromUse) => {
      state.check();
      const existing = state.copies.get(original);
      const previous = state.aliases.get(original);
      if (previous) {
        if (fromUse && existing)
          restoreCapturedInstancePaint(original, existing, scope);
        return previous;
      }
      if (task === null || task === void 0 ? void 0 : task.isExcludedSource(original)) {
        const missing = privateId();
        state.aliases.set(original, missing);
        return missing;
      }
      if (existing) {
        if (fromUse)
          restoreCapturedInstancePaint(original, existing, scope);
        const id2 = readDOMProperty(existing, "id") && (state.scopeRoot(scope) === state.scopeRoot(state.sourceScope) || readDOMProperty(existing, "id") !== readDOMProperty(original, "id")) ? readDOMProperty(existing, "id") : privateId();
        writeDOMProperty(existing, "id", id2);
        state.aliases.set(original, id2);
        state.afterAwait(await visit(existing, scope));
        return id2;
      }
      const id = !scope.external && !state.ids.has(readDOMProperty(original, "id")) ? readDOMProperty(original, "id") : privateId();
      state.ids.add(id);
      state.aliases.set(original, id);
      const copy = scope.external ? readDOMMethod(state.targetDocument, "importNode")(original, true) : state.afterAwait(await (0, state.cloneLocal)(original, fromUse && canPreserveInstancePaint(original, scope)));
      if (!copy)
        return void 0;
      if (scope.styleHost && scope.stylePolicy) {
        state.afterAwait(await freezeSVGFragmentStyles(original, copy, state.scopeRoot(scope), scope.styleHost, state.afterAwait(await state.styleEnvironment.getDocument()), scope.stylePolicy, (text, style) => {
          state.check();
          return rewriteSVGStyleURLs(text, (value2) => {
            state.check();
            if (value2.startsWith("#"))
              return void 0;
            try {
              return new URL(value2, baseFor(style, scope)).href;
            } catch (_a2) {
              return void 0;
            }
          });
        }, state.pageStyles, (families) => {
          state.check();
          return state.options.fontEmbedCSS != null ? Promise.resolve(state.options.fontEmbedCSS) : state.options.skipFonts ? Promise.resolve("") : getSVGStyleFontCSS(families, loadedFontFamilies, state.source, state.options);
        }, (error) => {
          state.check();
          task === null || task === void 0 ? void 0 : task.check();
          loader.reportFailure("external-svg-font-metrics", "font", error, "preserve", { prefix: "Unable to load a source font for SVG measurement: " });
        }, async (text) => {
          state.check();
          let complete = true;
          const prepared = state.afterAwait(await prepareSVGFileStyle(text, state.afterAwait(await state.styleEnvironment.getDocument()), scope.stylePolicy, (url) => {
            state.check();
            return loader.load(url, "stylesheet", "text/css");
          }, async () => {
            state.check();
            task === null || task === void 0 ? void 0 : task.check();
            state.afterAwait(await (task === null || task === void 0 ? void 0 : task.maybeYieldClone()));
          }, (url, error) => {
            state.check();
            complete = false;
            task === null || task === void 0 ? void 0 : task.check();
            if (error instanceof ResourceResolverError)
              throw error;
            loader.reportFailure(url, "stylesheet", error, "omit");
          }));
          return { text: prepared, complete };
        }, (node) => baseFor(node, scope), scope.url, nativeStylesheetPaintPolicy, mayUseInactiveFill(original, scope) ? state.afterAwait(await inactiveFillDependenciesSafe(original, scope)) : false));
      }
      readDOMMethod(copy, "setAttribute")("id", id);
      const register = (native, node) => {
        state.check();
        const old = state.copies.get(native);
        if (old && !state.primary.has(old)) {
          readDOMMethod(node, "replaceWith")(old);
          return;
        }
        state.origins.set(node, { source: native, scope });
        if (!old)
          state.copies.set(native, node);
        if (readDOMProperty(native, "id") && node !== copy) {
          const alias = old && state.primary.has(old) ? privateId() : state.aliases.get(native) || (scope.external || state.ids.has(readDOMProperty(native, "id")) ? privateId() : readDOMProperty(native, "id"));
          state.ids.add(alias);
          if (!old || !state.primary.has(old))
            state.aliases.set(native, alias);
          readDOMMethod(node, "setAttribute")("id", alias);
        }
        if (scope.external) {
          copyDOMCollection(readDOMProperty(native, "children")).forEach((child, index) => {
            state.check();
            return register(child, readDOMProperty(readDOMProperty(node, "children"), index));
          });
        }
      };
      register(original, copy);
      if (!scope.external) {
        copyDOMCollection(readDOMMethod(copy, "querySelectorAll")("*")).forEach((node) => {
          state.check();
          const native = task === null || task === void 0 ? void 0 : task.getCloneSource(node);
          if (native && readDOMMethod(copy, "contains")(node))
            register(native, node);
        });
      }
      append(copy);
      state.afterAwait(await visit(copy, scope));
      return id;
    };
    const fragmentMode = async (kind) => {
      state.check();
      state.fragmentDecoding || (state.fragmentDecoding = measureSVGFragmentDecoding(state.targetDocument, state.options));
      return state.afterAwait(await state.fragmentDecoding)[kind];
    };
    const localReference = async (id, kind) => {
      const escaped = encodeURIComponent(id);
      if (escaped === id)
        return "#" + escaped;
      return "#" + encodeLocalSVGFragment(id, escaped, await fragmentMode(kind));
    };
    const reference = async (value2, original, scope, link, directFill = false) => {
      var _a2;
      state.check();
      if (!value2.trim())
        return value2;
      const instance = link && readDOMProperty(link, "localName") === "use" ? link : void 0;
      const kind = link ? "link" : "paint";
      let target;
      let id;
      try {
        target = new URL(value2, baseFor(original, scope));
        const fragment = target.hash.slice(1);
        id = decodeSVGFragment(fragment);
        const authoredFragment = value2.startsWith("#") ? value2.slice(1) : void 0;
        if (fragment.includes("%") || (authoredFragment === null || authoredFragment === void 0 ? void 0 : authoredFragment.includes("%"))) {
          const charset = readDOMProperty(readDOMProperty(original, "ownerDocument"), "characterSet");
          if (id === void 0 || (authoredFragment === null || authoredFragment === void 0 ? void 0 : authoredFragment.includes("%")) || charset !== "UTF-8") {
            id = decodeSVGFragment(fragment, authoredFragment, await fragmentMode(kind), charset);
          }
        }
      } catch (_b) {
        state.check();
        return value2;
      }
      if (id === void 0)
        return value2;
      if (!target.hash && !instance)
        return scope.external ? target.href : value2;
      target.hash = "";
      const local = value2.startsWith("#") || target.href === scope.url;
      const edgeKey = JSON.stringify([target.href, id]);
      const active = instance && state.activeUses.get(edgeKey);
      if (active) {
        const alias = state.aliases.get(active);
        if (alias)
          return localReference(alias, kind);
      }
      let owner;
      let definition;
      try {
        if (instance && !id && !local) {
          const policy = state.afterAwait(await nativeStylePolicy());
          if (policy && !policy.whole)
            return "";
        }
        owner = local ? scope : target.href === state.sourceScope.url ? state.sourceScope : state.afterAwait(await loadScope(target.href));
        if (owner.external && instance) {
          const policy = state.afterAwait(await nativeStylePolicy());
          if (policy) {
            const fragmentScope = scope.external ? scope.fragmentScope : !owner.custom || nativeInstance(instance, value2) ? scope : void 0;
            const key = JSON.stringify([
              owner.url,
              svgStyleContextKey(instance),
              fragmentKey(fragmentScope)
            ]);
            let styled = state.styledScopes.get(key);
            if (!styled) {
              styled = Object.assign(Object.assign({}, owner), { root: readDOMMethod(state.scopeRoot(owner), "cloneNode")(true), ids: void 0, styleHost: instance, stylePolicy: policy, fragmentScope });
              state.styledScopes.set(key, state.ownScope(styled));
            }
            owner = styled;
          }
        }
        definition = id ? find(owner, id) : readDOMProperty(state.scopeRoot(owner), "nodeType") === Node.DOCUMENT_NODE ? readDOMProperty(state.scopeRoot(owner), "documentElement") : readDOMProperty(state.scopeRoot(owner), "nodeType") === Node.ELEMENT_NODE ? state.scopeRoot(owner) : void 0;
        if (!definition || readDOMProperty(definition, "namespaceURI") !== svgNamespace)
          definition = void 0;
        if (!definition && owner.external)
          throw new Error(`SVG symbol not found: ${target.href}#${id}`);
      } catch (error) {
        state.check();
        task === null || task === void 0 ? void 0 : task.check();
        if (error instanceof ResourceResolverError)
          throw error;
        loader.reportFailure(target.href, "image", error, "preserve");
        return value2;
      }
      if (!definition) {
        if (link && readDOMProperty(link, "localName") === "feImage" && state.ids.has(id) && getSVGReference(original) === value2) {
          const collision = readDOMMethod(state.root, "querySelector")("#" + CSS.escape(id));
          const origin = collision && state.origins.get(collision);
          if (origin && origin.scope !== scope)
            return "#" + privateId();
        }
        return value2;
      }
      if (instance && scope.external && scope.stylePolicy && owner.external && owner.url !== scope.url && owner.url === target.href && !scope.custom && !owner.custom && ["http:", "https:", "blob:"].includes(target.protocol) && target.origin === new URL(scope.url).origin && target.origin === new URL(state.sourceScope.url).origin && supportedSafari272() && !state.options.onClone && !state.options.onCloneNode && !state.options.fetchRequestInit && !state.options.cacheBust && state.options.includeQueryParams !== false && !((_a2 = state.options.plugins) === null || _a2 === void 0 ? void 0 : _a2.some(({ transformClone }) => transformClone)) && !readDOMMethod(state.scopeRoot(scope), "querySelector")(svgMotion) && state.afterAwait(await nativeCrossFileUsePaint()) === false)
        return "";
      if (directFill && owner.external && !owner.custom && owner.url === target.href && (target.protocol === "http:" || target.protocol === "https:" || target.protocol === "blob:" && target.origin !== "null" && target.href !== scope.url) && target.origin === new URL(scope.url).origin && readDOMProperty(definition, "localName") === "pattern" && !getSVGReference(definition) && !readDOMMethod(state.scopeRoot(owner), "querySelector")(svgMotion)) {
        const nativePaint = state.afterAwait(await nativeDirectPatternPaint());
        if (nativePaint !== void 0 && (task === null || task === void 0 ? void 0 : task.svgShapeGrid) && readDOMProperty(original, "localName") !== "rect")
          task.svgShapePaint = true;
        if (nativePaint === false)
          return "";
      }
      if (instance)
        state.activeUses.set(edgeKey, definition);
      try {
        const alias = state.afterAwait(await copyDefinition(definition, owner, instance !== void 0));
        return alias ? localReference(alias, kind) : value2;
      } finally {
        if (instance)
          state.activeUses.delete(edgeKey);
      }
    };
    const patternFillFallback = (value2, paint2) => {
      var _a2, _b;
      const { original, scope } = state.read(paint2);
      const name = readDOMProperty(original, "localName");
      if (readDOMProperty(original, "namespaceURI") !== svgNamespace || name !== "rect" && (!(task === null || task === void 0 ? void 0 : task.svgShapeGrid) || !["circle", "ellipse", "path", "polygon", "polyline"].includes(name)) || state.options.onClone || state.options.onCloneNode || ((_a2 = state.options.style) === null || _a2 === void 0 ? void 0 : _a2.fill) !== void 0 || state.options.fetchRequestInit || state.options.cacheBust || state.options.includeQueryParams === false || ((_b = state.options.plugins) === null || _b === void 0 ? void 0 : _b.some(({ transformClone }) => transformClone)))
        return void 0;
      const fill = explicitSVGFill(value2);
      if (!fill || fill.url.startsWith("#"))
        return void 0;
      const style = readDOMProperty(original, "style");
      const authored = explicitSVGFill(readDOMMethod(style, "getPropertyValue")("fill") || readDOMMethod(original, "getAttribute")("fill") || "");
      if (!authored || authored.url.startsWith("#"))
        return void 0;
      try {
        const base = baseFor(original, scope);
        const href = new URL(fill.url, base).href;
        if (new URL(authored.url, base).href !== href)
          return void 0;
        if (scope.external) {
          const host = scope.styleHost;
          const native = host && (task === null || task === void 0 ? void 0 : task.getCloneSource(host));
          const nativeHref = native && getSVGReference(native);
          const owner = state.scopeRoot(scope);
          const carrier = new URL(scope.url);
          if (!scope.stylePolicy || scope.stylePolicy.page || scope.custom || !["http:", "https:", "blob:"].includes(carrier.protocol) || carrier.origin === "null" || carrier.origin !== new URL(state.sourceScope.url).origin || !/^(?:https?:\/\/|blob:|\/)/i.test(authored.url) || !host || !native || !nativeHref || !nativeInstance(host, nativeHref) || withoutHash(new URL(nativeHref, readDOMProperty(native, "baseURI")).href) !== scope.url || readDOMMethod(original, "closest")("pattern,mask,marker,clipPath") || readDOMMethod(owner, "querySelector")(svgMotion + ",style,link") || copyDOMCollection(readDOMProperty(owner, "childNodes")).some((node) => readDOMProperty(node, "nodeType") === Node.PROCESSING_INSTRUCTION_NODE))
            return void 0;
          return fill.fallback;
        }
        const document2 = readDOMProperty(original, "ownerDocument");
        const view = readDOMProperty(document2, "defaultView");
        const getAnimations = readDOMProperty(original, "getAnimations");
        if (!view || !readDOMProperty(original, "isConnected") || document2 !== readDOMProperty(state.source, "ownerDocument") || document2 !== state.scopeRoot(scope) || readDOMMethod(original, "closest")("defs,symbol,pattern,mask,marker,clipPath") || typeof getAnimations !== "function" || Reflect.apply(getAnimations, original, []).length !== 0 || readDOMMethod(document2, "querySelector")(svgMotion))
          return void 0;
        const computed = explicitSVGFill(readDOMMethod(readDOMMethod(view, "getComputedStyle")(original), "getPropertyValue")("fill"));
        if (computed && !computed.url.startsWith("#") && new URL(computed.url, base).href === href)
          return fill.fallback;
      } catch (_c) {
      }
      return void 0;
    };
    function paintValue(value2, original, scope, property3) {
      state.check();
      return paintScope(value2, state.hold({ original, scope }), property3);
    }
    async function paintScope(value2, paint2, property3) {
      state.check();
      try {
        const fallback = property3 === "fill" ? patternFillFallback(value2, paint2) : void 0;
        let frozenFill;
        const resolvedValue = state.afterAwait(await rewriteSVGStyleURLsAsync(value2, async (url) => {
          var _a2;
          state.check();
          let resolved = url;
          if (property3.startsWith("background") || property3 === "cursor") {
            if (state.read(paint2).scope.external)
              resolved = new URL(resolved, baseFor(state.read(paint2).original, state.read(paint2).scope)).href;
          } else {
            resolved = state.afterAwait(await reference(resolved, state.read(paint2).original, state.read(paint2).scope.external && ((_a2 = state.read(paint2).scope.stylePolicy) === null || _a2 === void 0 ? void 0 : _a2.fragment) === "page" && resolved.startsWith("#") ? state.read(paint2).scope.fragmentScope || state.read(paint2).scope : state.read(paint2).scope, void 0, fallback !== void 0));
            if (resolved === "")
              frozenFill = fallback;
          }
          return resolved === url ? void 0 : resolved;
        }));
        return frozenFill !== null && frozenFill !== void 0 ? frozenFill : resolvedValue;
      } finally {
        state.release(paint2);
      }
    }
    async function visit(node, fallback) {
      state.check();
      if (state.visited.has(node))
        return;
      state.visited.add(node);
      task === null || task === void 0 ? void 0 : task.check();
      state.afterAwait(await (task === null || task === void 0 ? void 0 : task.maybeYieldClone()));
      const origin = state.origins.get(node);
      const original = (origin === null || origin === void 0 ? void 0 : origin.source) || state.source;
      const scope = (origin === null || origin === void 0 ? void 0 : origin.scope) || fallback;
      if (readDOMProperty(node, "namespaceURI") === svgNamespace) {
        const href = getSVGReference(node);
        const name = readDOMProperty(node, "localName");
        if (href && (definitionLinks.has(name) || name === "feImage" && href.startsWith("#")))
          setSVGReference(node, state.afterAwait(await reference(href, original, scope, node)));
        else if (href && scope.external && ["image", "feImage"].includes(name))
          setSVGReference(node, new URL(href, baseFor(original, scope)).href);
        const attributes = copyDOMCollection(readDOMProperty(node, "attributes"));
        for (let index = 0; index < attributes.length; index += 1) {
          const attribute = attributes[index];
          if (paintPropertySet.has(readDOMProperty(attribute, "localName"))) {
            writeDOMProperty(attribute, "value", state.afterAwait(
              // eslint-disable-next-line no-await-in-loop
              await paintValue(readDOMProperty(attribute, "value"), original, scope, readDOMProperty(attribute, "localName"))
            ));
          }
        }
      }
      const style = readDOMProperty(node, "style");
      if (style) {
        for (let index = 0; index < paintProperties.length; index += 1) {
          const property3 = paintProperties[index];
          if (readDOMMethod(style, "getPropertyValue")(property3).includes("url(")) {
            const value2 = state.afterAwait(
              // eslint-disable-next-line no-await-in-loop
              await paintValue(readDOMMethod(style, "getPropertyValue")(property3), original, scope, property3)
            );
            readDOMMethod(style, "setProperty")(property3, value2, readDOMMethod(style, "getPropertyPriority")(property3));
          }
        }
      }
      const children = copyDOMCollection(readDOMProperty(node, "children"));
      for (let index = 0; index < children.length; index += 1) {
        state.afterAwait(await visit(children[index], scope));
      }
    }
    state.afterAwait(await visit(state.root, state.sourceScope));
  }

  // node_modules/html-to-image/es/embed-images.js
  async function embedProp(propName, style, baseURI, options, shorthand) {
    const value2 = readDOMMethod(style, "getPropertyValue");
    if (!value2(propName) && shorthand) {
      propName = shorthand;
    }
    const before = value2(propName);
    if (!before)
      return false;
    const after = await embedResources(before, baseURI, options);
    if (after === before)
      return false;
    const priority = readDOMMethod(style, "getPropertyPriority");
    const set = readDOMMethod(style, "setProperty");
    const border = propName === "mask" || propName === "-webkit-mask" ? copyDOMCollection(style).filter((name) => /^(?:mask-border|-webkit-mask-box-image)(?:-|$)/.test(name)).map((name) => ({
      name,
      value: value2(name),
      priority: priority(name)
    })) : [];
    set(propName, after, priority(propName));
    border.forEach((entry) => {
      if (entry.value && (value2(entry.name) !== entry.value || priority(entry.name) !== entry.priority))
        set(entry.name, entry.value, entry.priority);
    });
    return value2(propName) !== before;
  }
  async function embedBackground(style, baseURI, options) {
    if (!style)
      return false;
    const background = await embedProp("background-image", style, baseURI, options, "background");
    const mask = await embedProp("mask-image", style, baseURI, options, "mask");
    const webkitMask = await embedProp("-webkit-mask-image", style, baseURI, options, "-webkit-mask");
    const border = await embedProp("mask-border-source", style, baseURI, options, "mask-border");
    const webkitBorder = await embedProp("-webkit-mask-box-image-source", style, baseURI, options, "-webkit-mask-box-image");
    return background || mask || webkitMask || border || webkitBorder;
  }
  async function embedStyleRules(node, options, context) {
    if (readDOMProperty(node, "localName") !== "style" || !readDOMProperty(node, "textContent"))
      return;
    const parserDocument = context.parserDocument || (context.parserDocument = readDOMMethod(readDOMProperty(readDOMProperty(node, "ownerDocument"), "implementation"), "createHTMLDocument")());
    const parser = Reflect.apply(readDOMProperty(parserDocument, "createElement"), parserDocument, ["style"]);
    const type = readDOMMethod(node, "getAttribute")("type");
    if (type)
      readDOMMethod(parser, "setAttribute")("type", type);
    writeDOMProperty(parser, "textContent", readDOMProperty(node, "textContent"));
    readDOMMethod(readDOMProperty(parserDocument, "head"), "append")(parser);
    try {
      const sheet = readDOMProperty(parser, "sheet");
      if (!sheet)
        return;
      const baseURI = readDOMProperty(node, "baseURI");
      let changed = false;
      const visit = async (rules) => {
        await Promise.all(copyDOMCollection(rules).map(async (rule) => {
          if (readDOMProperty(rule, "type") === CSSRule.STYLE_RULE) {
            const style = readDOMProperty(rule, "style");
            changed = await embedBackground(style, baseURI, options) || changed;
          }
          if (hasDOMProperty("cssRules", rule)) {
            await visit(readDOMProperty(rule, "cssRules"));
          }
        }));
      };
      await visit(readDOMProperty(sheet, "cssRules"));
      if (changed) {
        writeDOMProperty(node, "textContent", serializeStyleRules(readDOMProperty(sheet, "cssRules")));
      }
    } finally {
      readDOMMethod(readDOMProperty(parserDocument, "head"), "removeChild")(parser);
    }
  }
  var responsiveImages = /* @__PURE__ */ new WeakMap();
  function pictureSources(image) {
    const picture = readDOMProperty(image, "parentElement");
    const sources = [];
    if (!picture || !isInstanceOfElement(picture, HTMLPictureElement))
      return sources;
    const children = copyDOMCollection(readDOMProperty(picture, "children"));
    if (children.some((child) => child !== image && isInstanceOfElement(child, HTMLImageElement))) {
      return void 0;
    }
    for (let i = 0; i < children.length; i += 1) {
      const child = children[i];
      if (child === image)
        break;
      if (isInstanceOfElement(child, HTMLSourceElement) && readDOMProperty(child, "srcset")) {
        sources.push(child);
      }
    }
    return sources;
  }
  function responsiveInputs(image, sources) {
    const imageAttribute = readDOMMethod(image, "getAttribute");
    return JSON.stringify([
      readDOMProperty(image, "baseURI"),
      imageAttribute("src"),
      imageAttribute("srcset"),
      imageAttribute("sizes"),
      sources.map((source) => {
        const attribute = readDOMMethod(source, "getAttribute");
        return ["srcset", "sizes", "media", "type"].map((name) => attribute(name));
      })
    ]);
  }
  var responsivePngDataURLLimit = 1e6;
  var singleDensityCandidate = /^(\S+)(?:[\t\n\f\r ]+((?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)x)?$/;
  var fixedSourceSize = /^[\t\n\f\r ]*([1-9]\d*)(?:\.0+)?px[\t\n\f\r ]*$/i;
  function responsiveSrcset(candidate) {
    return readDOMProperty(candidate, "srcset").replace(/^[\t\n\f\r ]+|[\t\n\f\r ]+$/g, "");
  }
  function matchesUnitDensityWidthCandidate(candidate, srcset, selected) {
    var _a;
    const size = (_a = fixedSourceSize.exec(readDOMProperty(candidate, "sizes"))) === null || _a === void 0 ? void 0 : _a[1];
    if (!size || !Number.isSafeInteger(Number(size)))
      return void 0;
    const descriptor = /^(\S+)[\t\n\f\r ]+([1-9]\d*)w[\t\n\f\r ]*(?:,[\t\n\f\r ]*|$)/;
    const baseURI = readDOMProperty(candidate, "baseURI");
    let matches3 = false;
    let rest = srcset;
    while (rest) {
      const token = descriptor.exec(rest);
      if (!token || token[1].startsWith(",") || token[1].endsWith(","))
        return void 0;
      if (new URL(token[1], baseURI).href === selected) {
        if (token[2] !== size)
          return void 0;
        matches3 = true;
      }
      rest = rest.slice(token[0].length);
    }
    return matches3;
  }
  function hasUnitDensitySelection(image, sources, selected) {
    if (!readDOMProperty(image, "complete"))
      return false;
    let matches3 = readDOMProperty(image, "src") === selected;
    const candidates2 = [image, ...sources];
    for (let index = 0; index < candidates2.length; index += 1) {
      const candidate = candidates2[index];
      const srcset = responsiveSrcset(candidate);
      if (!srcset)
        continue;
      const token = singleDensityCandidate.exec(srcset);
      if ((token === null || token === void 0 ? void 0 : token[2]) && !/^1(?:\.0+)?$/.test(token[2]))
        return false;
      try {
        const match = token ? new URL(token[1], readDOMProperty(candidate, "baseURI")).href === selected : matchesUnitDensityWidthCandidate(candidate, srcset, selected);
        if (match === void 0)
          return false;
        matches3 || (matches3 = match);
      } catch (_a) {
        return false;
      }
    }
    return matches3;
  }
  function readResponsivePngSize(url) {
    if (url.length > responsivePngDataURLLimit)
      return void 0;
    return staticPngSize(url);
  }
  function matchesOnlyPngDensity(image, url, density2) {
    const size = readResponsivePngSize(url);
    if (!size)
      return false;
    const width = readDOMProperty(image, "naturalWidth");
    const height = readDOMProperty(image, "naturalHeight");
    const encodedMax = Math.max(size.width, size.height);
    const encodedMin = Math.min(size.width, size.height);
    const naturalMax = Math.max(width, height);
    const naturalMin = Math.min(width, height);
    if (!naturalMin || naturalMax === encodedMax && naturalMin === encodedMin)
      return false;
    const matchesAxis = (natural, encoded) => Math.abs(natural - encoded / density2) < 1;
    return matchesAxis(naturalMax, encodedMax) && matchesAxis(naturalMin, encodedMin);
  }
  function parseSelectedCandidate(source, selected, autoSize = false) {
    var _a, _b;
    const size = (_a = fixedSourceSize.exec(readDOMProperty(source, "sizes"))) === null || _a === void 0 ? void 0 : _a[1];
    const base = readDOMProperty(source, "baseURI");
    let match;
    let widthSet;
    let rest = responsiveSrcset(source);
    try {
      while (rest) {
        const url = (_b = /^[^\t\n\f\r ]+/.exec(rest)) === null || _b === void 0 ? void 0 : _b[0];
        if (!url || url.startsWith(","))
          return void 0;
        rest = rest.slice(url.length).replace(/^[\t\n\f\r ]+/, "");
        const bare = url.endsWith(",");
        const reference = bare ? url.slice(0, -1) : url;
        const token = bare ? ["", ""] : /^([^\t\n\f\r ,]*)[\t\n\f\r ]*(?:,[\t\n\f\r ]*|$)/.exec(rest);
        if (!token || reference.endsWith(","))
          return void 0;
        const descriptor = token[1];
        const width = /^[1-9]\d*w$/.test(descriptor);
        const number2 = Number(descriptor.slice(0, -1));
        if (widthSet !== void 0 && width !== widthSet || width && !autoSize && (!size || !Number.isSafeInteger(Number(size))) || descriptor && (!Number.isFinite(number2) || number2 <= 0 || !width && !singleDensityCandidate.test(`${reference} ${descriptor}`)))
          return void 0;
        widthSet = width;
        if (new URL(reference, base).href === selected) {
          if (match !== void 0)
            return void 0;
          match = descriptor || "1x";
        }
        rest = rest.slice(token[0].length);
      }
    } catch (_c) {
      return void 0;
    }
    return { descriptor: match };
  }
  function findStandaloneDensityCandidate(image, selected) {
    if (!readDOMProperty(image, "complete"))
      return void 0;
    const match = parseSelectedCandidate(image, selected);
    const descriptor = match === null || match === void 0 ? void 0 : match.descriptor;
    if (!descriptor)
      return void 0;
    if (readDOMProperty(image, "src") === selected && (descriptor.endsWith("w") || !matchesOnlyPngDensity(image, selected, Number(descriptor.slice(0, -1)))))
      return void 0;
    return { descriptor };
  }
  function findPictureDensityCandidate(image, sources, selected) {
    if (!readDOMProperty(image, "complete") || readDOMProperty(image, "src") === selected)
      return void 0;
    let candidate;
    const elements2 = [image, ...sources];
    for (let index = 0; index < elements2.length; index += 1) {
      const match = parseSelectedCandidate(elements2[index], selected);
      if (!match)
        return void 0;
      if (!match.descriptor)
        continue;
      if (candidate)
        return void 0;
      candidate = {
        sourceIndex: index === 0 ? void 0 : index - 1,
        descriptor: match.descriptor
      };
    }
    return candidate;
  }
  function rememberResponsiveImage(source, copy, options, isRoot) {
    const sources = pictureSources(source);
    if (!sources)
      return;
    if (!sources.length && !readDOMProperty(source, "srcset"))
      return;
    const url = readDOMProperty(source, "currentSrc");
    if (!url)
      return;
    const unitDensity = hasUnitDensitySelection(source, sources, url);
    let densityCandidate;
    if (!unitDensity) {
      if (!sources.length)
        densityCandidate = findStandaloneDensityCandidate(source, url);
      else if (!isRoot)
        densityCandidate = findPictureDensityCandidate(source, sources, url);
    }
    const auto = !unitDensity && !densityCandidate && !sources.length ? observedAutoImage(source, url, options) : void 0;
    responsiveImages.set(copy, {
      url,
      inputs: responsiveInputs(copy, isRoot ? [] : sources),
      unitDensity,
      densityCandidate: densityCandidate !== null && densityCandidate !== void 0 ? densityCandidate : auto === null || auto === void 0 ? void 0 : auto.densityCandidate,
      scaleDownHeight: auto === null || auto === void 0 ? void 0 : auto.scaleDownHeight
    });
  }
  var pixelSize = /^\d+(?:\.\d+)?px$/;
  function hasZeroBorderAndPadding(value2) {
    return ["top", "right", "bottom", "left"].every((side) => [`padding-${side}`, `border-${side}-width`].every((name) => ["", "0px"].includes(value2(name))));
  }
  var autoImagePngAxisLimit = 2048;
  function isLargeScaleDownPng(source, height) {
    const size = readResponsivePngSize(source);
    return size != null && size.width <= autoImagePngAxisLimit && size.height <= autoImagePngAxisLimit && Math.min(size.width, size.height) > height;
  }
  var autoImageLayoutUnits = 64;
  function readOpaqueImageEdge(image, natural, axis, raster) {
    const units = autoImageLayoutUnits;
    const length = units * 2;
    const origin = natural - 1;
    const probe = readDOMMethod(document, "createElement")("canvas");
    writeDOMProperty(probe, "width", length);
    writeDOMProperty(probe, "height", 1);
    const reader = readDOMMethod(probe, "getContext")("2d", {
      willReadFrequently: true
    });
    if (!reader)
      return void 0;
    if (raster)
      reader.imageSmoothingEnabled = false;
    if (axis === "width")
      reader.setTransform(units, 0, 0, raster ? units : 1, -units * origin, 0);
    else
      reader.setTransform(0, units, units, 0, -units * origin, 0);
    reader.drawImage(image, 0, 0);
    const { data } = reader.getImageData(0, 0, length, 1);
    let edge = 3;
    while (edge < data.length && data[edge] === 255)
      edge += 4;
    if (edge === 3 || edge >= data.length)
      return void 0;
    for (let offset = edge; offset < data.length; offset += 4) {
      if (data[offset] !== 0)
        return void 0;
    }
    return origin + (edge - 3) / (units * 4);
  }
  function hasOpaqueRasterBounds(image, width, height) {
    const probe = readDOMMethod(document, "createElement")("canvas");
    writeDOMProperty(probe, "width", 2);
    writeDOMProperty(probe, "height", 2);
    const reader = readDOMMethod(probe, "getContext")("2d", {
      willReadFrequently: true
    });
    if (!reader)
      return false;
    reader.imageSmoothingEnabled = false;
    const x = width - 1;
    const y = height - 1;
    const sample = (repeat) => {
      const pattern = reader.createPattern(image, repeat);
      if (!pattern)
        return void 0;
      reader.setTransform(1, 0, 0, 1, -x, -y);
      reader.clearRect(x, y, 2, 2);
      reader.fillStyle = pattern;
      reader.fillRect(x, y, 2, 2);
      return reader.getImageData(0, 0, 2, 2).data;
    };
    const edge = sample("no-repeat");
    if ((edge === null || edge === void 0 ? void 0 : edge[3]) !== 255 || edge[7] || edge[11] || edge[15])
      return false;
    const wrap = sample("repeat");
    return (wrap === null || wrap === void 0 ? void 0 : wrap[7]) === 255 && wrap[11] === 255 && wrap[15] === 255;
  }
  function observedAutoNoneDensity(image, url, dataPng) {
    var _a;
    const size = dataPng ? staticPngSize(url, true) : void 0;
    const descriptor = (_a = parseSelectedCandidate(image, url, true)) === null || _a === void 0 ? void 0 : _a.descriptor;
    if (!(descriptor === null || descriptor === void 0 ? void 0 : descriptor.endsWith("w")) || readDOMProperty(image, "src") === url)
      return void 0;
    const rasterWidth = Number(descriptor.slice(0, -1));
    const naturalWidth = readDOMProperty(image, "naturalWidth");
    const naturalHeight = readDOMProperty(image, "naturalHeight");
    if (!naturalWidth || !naturalHeight || Math.max(rasterWidth, (size === null || size === void 0 ? void 0 : size.height) || 0, naturalWidth, naturalHeight) > autoImagePngAxisLimit || (dataPng ? rasterWidth !== (size === null || size === void 0 ? void 0 : size.width) : new URL(url).origin !== location.origin))
      return void 0;
    if (!dataPng && (naturalHeight - 1) * rasterWidth > (naturalWidth + 1) * autoImagePngAxisLimit)
      return void 0;
    const width = readOpaqueImageEdge(image, naturalWidth, "width", !dataPng);
    if (width == null)
      return void 0;
    if (size) {
      if (Math.abs(width * size.height / rasterWidth - naturalHeight) >= 1)
        return void 0;
    } else {
      const density2 = rasterWidth / width;
      const height = readOpaqueImageEdge(image, naturalHeight, "height", true);
      if (height == null || density2 > autoImageLayoutUnits / 4)
        return void 0;
      const rasterHeight = Math.round(height * density2);
      const ratio = rasterHeight / rasterWidth;
      if (rasterHeight < 1 || rasterHeight > autoImagePngAxisLimit || Math.abs(height - width * ratio) > (1 + ratio) / autoImageLayoutUnits || !hasOpaqueRasterBounds(image, rasterWidth, rasterHeight))
        return void 0;
    }
    if (readDOMProperty(image, "currentSrc") !== url)
      return void 0;
    return { descriptor: rasterWidth / width + "x" };
  }
  function observedAutoImage(image, url, options) {
    var _a, _b;
    const dataPng = url.startsWith("data:image/png;base64,");
    if (options.onClone || options.onCloneNode || options.onImageErrorHandler || options.stylePropertiesForNode || ((_a = options.includeStyleProperties) === null || _a === void 0 ? void 0 : _a.length) || ((_b = options.plugins) === null || _b === void 0 ? void 0 : _b.length) || options.filter || Object.keys(options.style || {}).length || (dataPng ? url.length > responsivePngDataURLLimit : !/^https?:\/\//i.test(url)) || !supportedSafari272())
      return void 0;
    try {
      const touch = CSS.supports("-webkit-touch-callout", "none");
      const platform = navigator.platform;
      if (!(touch ? platform === "iPhone" : platform.startsWith("Mac")) || !dataPng && readDOMProperty(image, "src") === url || !readDOMProperty(image, "complete") || readDOMProperty(image, "ownerDocument") !== document || readDOMProperty(image, "loading") !== "lazy" || !/^\s*auto(?:\s*,|\s*$)/i.test(readDOMProperty(image, "sizes")))
        return void 0;
      const style = readDOMMethod(window, "getComputedStyle")(image);
      const value2 = readDOMMethod(style, "getPropertyValue");
      const height = value2("height");
      const width = value2("width");
      const fit = value2("object-fit");
      if (fit !== "scale-down" && !(fit === "none" && !touch) || !["", "none"].includes(value2("object-view-box")) || !["", "normal"].includes(value2("content")) || !["", "from-image"].includes(value2("image-orientation")) || !["", "1dppx"].includes(value2("image-resolution")) || !hasZeroBorderAndPadding(value2) || !pixelSize.test(height) || !pixelSize.test(width))
        return void 0;
      if (fit === "none") {
        const densityCandidate = observedAutoNoneDensity(image, url, dataPng);
        return densityCandidate && { densityCandidate };
      }
      const imageHeight = parseFloat(height);
      const probeWidth = Math.min(autoImagePngAxisLimit, Math.ceil(parseFloat(width)));
      if (!imageHeight || !probeWidth || dataPng && !isLargeScaleDownPng(url, imageHeight))
        return void 0;
      const probe = readDOMMethod(document, "createElement")("canvas");
      writeDOMProperty(probe, "width", probeWidth);
      writeDOMProperty(probe, "height", 1);
      const reader = readDOMMethod(probe, "getContext")("2d", {
        willReadFrequently: true
      });
      if (!reader)
        return void 0;
      reader.drawImage(image, 0, -Math.ceil(imageHeight) - 1);
      const { data } = reader.getImageData(0, 0, probeWidth, 1);
      if (readDOMProperty(image, "currentSrc") !== url)
        return void 0;
      for (let offset = 3; offset < data.length; offset += 4)
        if (data[offset] === 255)
          return { scaleDownHeight: height };
    } catch (_c) {
    }
    return void 0;
  }
  function hasFixedImageBox(image, fit, preservesIntrinsicSize) {
    const value2 = readDOMMethod(readDOMProperty(image, "style"), "getPropertyValue");
    const animation = value2("animation-name");
    if (!["fill", "contain", "cover"].includes(fit) && !(preservesIntrinsicSize && ["none", "scale-down"].includes(fit)) || value2("all") || animation && animation !== "none" || ["width", "height"].some((name) => !pixelSize.test(value2(name))) || ["inline-size", "block-size"].some((name) => {
      const size = value2(name);
      return size && !pixelSize.test(size);
    })) {
      return false;
    }
    if (["width", "height", "inline-size", "block-size"].some((name) => {
      const min = value2(`min-${name}`);
      const max = value2(`max-${name}`);
      return min && min !== "auto" && !pixelSize.test(min) || max && max !== "none" && !pixelSize.test(max);
    })) {
      return false;
    }
    let parent = readDOMProperty(image, "parentElement");
    while (parent) {
      const style = readDOMProperty(parent, "style");
      const display = style && readDOMProperty(style, "display");
      if (display !== "contents")
        return ["block", "inline", "inline-block", "flow-root"].includes(display);
      parent = readDOMProperty(parent, "parentElement");
    }
    return true;
  }
  function selectedImage(image, options, context) {
    var _a, _b;
    const snapshot = responsiveImages.get(image);
    if (!snapshot)
      return;
    responsiveImages.delete(image);
    const { root } = context;
    if (!root || options.onImageErrorHandler)
      return;
    const value2 = readDOMMethod(readDOMProperty(image, "style"), "getPropertyValue");
    const fit = value2("object-fit");
    const densityCandidate = ["none", "scale-down"].includes(fit) ? snapshot.densityCandidate : void 0;
    const scaleDownFits = fit === "scale-down" && snapshot.scaleDownHeight === value2("height") && hasZeroBorderAndPadding(value2);
    if (!hasFixedImageBox(image, fit, snapshot.unitDensity || !!densityCandidate || scaleDownFits))
      return;
    (_a = context.hasStylesheets) !== null && _a !== void 0 ? _a : context.hasStylesheets = Boolean(copyDOMCollection(readDOMMethod(root, "querySelectorAll")('style, link[rel~="stylesheet" i]')).some((style) => !isUnchangedPseudoStyle(style)) || ((_b = getTask(options)) === null || _b === void 0 ? void 0 : _b.getClonedStyles(root).text));
    if (context.hasStylesheets)
      return;
    const sources = pictureSources(image);
    if (!sources || snapshot.inputs !== responsiveInputs(image, sources))
      return;
    return {
      url: snapshot.url,
      sources,
      scaleDownPngHeight: scaleDownFits && !isDataUrl(snapshot.url) ? snapshot.scaleDownHeight : void 0,
      density: densityCandidate && {
        source: densityCandidate.sourceIndex === void 0 ? image : sources[densityCandidate.sourceIndex],
        descriptor: densityCandidate.descriptor
      }
    };
  }
  async function loadScaleDownPng(url, height, options) {
    var _a;
    const type = getMimeType(url);
    const loader = getResourceLoader(options);
    try {
      const blob = await loader.load(url, "image", type);
      if (blob.size > responsivePngDataURLLimit * 3 / 4)
        return void 0;
      const dataURL = await blobToDataURL(blob.type || !type ? blob : blob.slice(0, blob.size, type));
      if (!isLargeScaleDownPng(dataURL, parseFloat(height)))
        return void 0;
      await createImage(dataURL, options);
      return dataURL;
    } catch (error) {
      const signal = ((_a = getTask(options)) === null || _a === void 0 ? void 0 : _a.context.signal) || options.signal;
      if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        throw signal.reason;
      if (error instanceof ResourceResolverError)
        throw error;
      loader.reportFailure(url, "image", error, "fallback-source", {
        reason: "decode"
      });
      return void 0;
    }
  }
  async function embedImageNode(clonedNode, options, context) {
    var _a;
    const image = isInstanceOfElement(clonedNode, HTMLImageElement) ? clonedNode : void 0;
    const isSVGImage = isInstanceOfElement(clonedNode, SVGImageElement) || readDOMProperty(clonedNode, "namespaceURI") === svgNamespace && readDOMProperty(clonedNode, "localName") === "feImage";
    if (!image && !isSVGImage)
      return;
    let selection = image && selectedImage(image, options, context);
    let verifiedPng;
    if (selection === null || selection === void 0 ? void 0 : selection.scaleDownPngHeight) {
      verifiedPng = await loadScaleDownPng(selection.url, selection.scaleDownPngHeight, options);
      if (!verifiedPng)
        selection = void 0;
    }
    if (image && !selection && !readDOMMethod(image, "getAttribute")("src"))
      return;
    let url = image ? (selection === null || selection === void 0 ? void 0 : selection.url) || readDOMProperty(image, "src") : getSVGReference(clonedNode) || "";
    if (isSVGImage && (!url || readDOMProperty(clonedNode, "localName") === "feImage" && url.startsWith("#")))
      return;
    if (!isDataUrl(url)) {
      try {
        url = new URL(url, readDOMProperty(clonedNode, "baseURI")).href;
      } catch (_b) {
      }
    }
    const missing = options.onImageErrorHandler ? "image-error-handler" : "reject";
    const dataURL = verifiedPng !== null && verifiedPng !== void 0 ? verifiedPng : isDataUrl(url) ? url : await resourceToDataURL(url, getMimeType(url), options, "image", missing);
    const activeImage = image && readDOMProperty(readDOMProperty(image, "ownerDocument"), "defaultView") ? image : void 0;
    if (image) {
      writeDOMProperty(image, "loading", "eager");
      writeDOMProperty(image, "srcset", "");
      selection === null || selection === void 0 ? void 0 : selection.sources.forEach((source) => {
        writeDOMProperty(source, "srcset", "");
      });
      if (!activeImage) {
        writeDOMProperty(image, "decoding", "sync");
        writeDOMProperty(image, "crossOrigin", "anonymous");
        writeDOMProperty(image, "src", dataURL);
      }
    }
    try {
      if (!verifiedPng || activeImage)
        await createImage(dataURL, options, activeImage);
    } catch (error) {
      (_a = getTask(options)) === null || _a === void 0 ? void 0 : _a.check();
      if (image)
        writeDOMProperty(image, "src", "");
      const diagnostic = dataURL ? getResourceLoader(options).reportFailure(url, "image", error, missing, {
        reason: "decode"
      }) : void 0;
      if (options.onImageErrorHandler) {
        await options.onImageErrorHandler.call(clonedNode, new Event("error"));
        return;
      }
      if (diagnostic && error instanceof Error)
        Object.assign(error, { diagnostic });
      throw error;
    }
    if (image && (selection === null || selection === void 0 ? void 0 : selection.density)) {
      const { source, descriptor } = selection.density;
      if (source !== image)
        readDOMMethod(source, "removeAttribute")("media");
      writeDOMProperty(source, "srcset", `${dataURL} ${descriptor}`);
      readDOMMethod(image, "removeAttribute")("src");
    }
    if (!image) {
      readDOMMethod(clonedNode, "setAttribute")("href", dataURL);
      readDOMMethod(clonedNode, "removeAttributeNS")("http://www.w3.org/1999/xlink", "href");
    }
  }
  async function embedChildren(clonedNode, options, context) {
    const children = toArray(readDOMProperty(clonedNode, "childNodes"));
    const deferreds = children.map((child) => embedNode(child, options, context));
    await Promise.all(deferreds).then(() => clonedNode);
  }
  async function embedNode(clonedNode, options, context) {
    if (isInstanceOfElement(clonedNode, Element)) {
      await embedBackground(readDOMProperty(clonedNode, "style"), readDOMProperty(clonedNode, "baseURI"), options);
      await embedImageNode(clonedNode, options, context);
      await embedStyleRules(clonedNode, options, context);
      await embedChildren(clonedNode, options, context);
    }
  }
  async function embedImages(clonedNode, options) {
    await embedNode(clonedNode, options, { root: clonedNode });
  }
  async function embedClonedStyles(css, document2, options) {
    const style = readDOMMethod(document2, "createElement")("style");
    writeDOMProperty(style, "textContent", css);
    await embedStyleRules(style, options, {});
    return readDOMProperty(style, "textContent") || "";
  }

  // node_modules/html-to-image/es/webkit-video-raster.js
  var properties = [
    "width",
    "height",
    "left",
    "top",
    "object-fit",
    "object-position"
  ];
  var pixels2 = /^-?\d+(?:\.\d+)?px$/;
  var percentages = /^(-?\d+(?:\.\d+)?)% (-?\d+(?:\.\d+)?)%$/;
  var density = 2;
  var candidates = /* @__PURE__ */ new WeakMap();
  function selectVideoRaster(root, options, width, height, nativeRatio, pixelRatio) {
    var _a;
    if (nativeRatio !== pixelRatio || !supportedSafari272() || ![width, height].every(Number.isInteger) || width * pixelRatio > 2048 || height * pixelRatio > 2048 || width * height * pixelRatio * pixelRatio > 1024 * 1024 || options.canvasWidth != null || options.canvasHeight != null || options.width != null || options.height != null || options.onClone || options.onCloneNode || ((_a = options.plugins) === null || _a === void 0 ? void 0 : _a.some(({ transformClone }) => transformClone)) || Object.keys(options.style || {}).length)
      return;
    const touchCallout = CSS.supports("-webkit-touch-callout", "none");
    if (pixelRatio === 3 ? !touchCallout || navigator.platform !== "iPhone" : pixelRatio !== 1 && pixelRatio !== density || !navigator.platform.startsWith("Mac") || touchCallout)
      return;
    const video = readDOMProperty(root, "firstElementChild");
    if (readDOMProperty(root, "ownerDocument") === document && readDOMProperty(root, "localName") === "div" && readDOMProperty(root, "childElementCount") === 1 && video && readDOMProperty(video, "localName") === "video")
      candidates.set(options, { target: new WeakSet([video]), pixelRatio });
  }
  var layoutUnit = (value2) => Math.trunc(value2 * 64) / 64;
  function ordinaryVideoPaint(value2) {
    return ["", "none"].includes(value2("object-view-box")) && ["", "auto"].includes(value2("image-rendering"));
  }
  function iPhoneUpsampledContain(geometry4, value2, rect, viewport, intrinsicWidth, intrinsicHeight) {
    const [width, height, left, top, fit, alignment] = geometry4;
    const x = rect.left - viewport.left;
    const y = rect.top - viewport.top;
    if (fit !== "contain" || alignment !== "50% 50%" || value2("position") !== "absolute" || ![width, height, left, top].every((axis) => pixels2.test(axis)) || parseFloat(width) !== rect.width || parseFloat(height) !== rect.height || parseFloat(left) !== x || parseFloat(top) !== y || ![x, y, rect.width, rect.height].every((axis) => Number.isInteger(axis * 64)) || rect.width * intrinsicHeight > rect.height * intrinsicWidth || ["top", "right", "bottom", "left"].some((side) => ["padding-" + side, "border-" + side + "-width"].some((name) => value2(name) !== "0px")) || ["top-left", "top-right", "bottom-left", "bottom-right"].some((corner) => value2(`border-${corner}-radius`) !== "0px"))
      return;
    const fitHeight = layoutUnit(rect.width * intrinsicHeight / intrinsicWidth);
    const fitTop = layoutUnit((rect.height - fitHeight) / 2);
    const frameX = Math.round(x * 3);
    const frameY = Math.round((y + Math.round(fitTop)) * 3);
    const frameRight = Math.round((x + Math.round(rect.width)) * 3);
    const frameBottom = Math.round((y + Math.round(fitTop + fitHeight)) * 3);
    if (frameRight - frameX <= intrinsicWidth || frameBottom - frameY <= intrinsicHeight)
      return;
    return {
      clip: [
        x * 3,
        y * 3,
        (rect.right - viewport.left) * 3,
        (rect.bottom - viewport.top) * 3
      ],
      frame: [frameX, frameY, frameRight, frameBottom]
    };
  }
  function videoRootPhase(root, rect, options, video) {
    var _a;
    const viewport = window.visualViewport;
    if (options.filter || ((_a = options.plugins) === null || _a === void 0 ? void 0 : _a.length) || video && document.visibilityState !== "visible" || nodeRoot(root) !== document || window !== readDOMProperty(window, "top") || window.scrollX !== 0 || window.scrollY !== 0 || !viewport || viewport.scale !== 1 || viewport.offsetLeft !== 0 || viewport.offsetTop !== 0 || rect.left < 0 || rect.top < 0 || rect.right > viewport.width || rect.bottom > viewport.height)
      return;
    const getStyle = readDOMMethod(window, "getComputedStyle");
    for (let ancestor = video !== null && video !== void 0 ? video : root; ancestor; ancestor = nodeProperty(ancestor, "parentElement")) {
      const value2 = readDOMMethod(getStyle(ancestor), "getPropertyValue");
      if (elementProperty(ancestor, "assignedSlot") || elementProperty(ancestor, "namespaceURI") !== "http://www.w3.org/1999/xhtml" || [
        "transform",
        "translate",
        "scale",
        "rotate",
        "perspective",
        "offset-path",
        "clip-path"
      ].some((name) => !["", "none"].includes(value2(name))) || !["", "auto"].includes(value2("clip")) || !["", "1", "normal"].includes(value2("zoom")) || ancestor !== root && ancestor !== video && ["overflow-x", "overflow-y"].some((name) => value2(name) !== "visible") || video && (!["", "1"].includes(value2("opacity")) || !["", "normal"].includes(value2("mix-blend-mode")) || [
        "filter",
        "backdrop-filter",
        "mask-image",
        "-webkit-mask-box-image-source"
      ].some((name) => !["", "none"].includes(value2(name)))))
        return;
    }
    return {
      x: rect.left * density % 1,
      y: rect.top * density % 1
    };
  }
  function freezeVideoRaster(video, options, encodeFrame) {
    const candidate = candidates.get(options);
    if (!(candidate === null || candidate === void 0 ? void 0 : candidate.target.has(video)))
      return;
    const { pixelRatio } = candidate;
    const nativeCrop = pixelRatio === 1;
    let frame;
    try {
      const media = readDOMProperty(video, "srcObject");
      const presentation = readOptionalDOMProperty(video, "webkitPresentationMode");
      if (presentation && presentation !== "inline" || !media && !readDOMProperty(video, "paused") || media && (typeof MediaStream !== "function" || typeof VideoFrame !== "function" || !(media instanceof MediaStream) || !readDOMProperty(media, "active")) || readDOMProperty(video, "seeking") || readDOMProperty(video, "poster") || readDOMProperty(video, "controls") || readDOMProperty(video, "readyState") < readDOMProperty(video, "HAVE_CURRENT_DATA"))
        return;
      const intrinsicWidth = readDOMProperty(video, "videoWidth");
      const intrinsicHeight = readDOMProperty(video, "videoHeight");
      if (!intrinsicWidth || !intrinsicHeight)
        return;
      if (pixelRatio !== density && (media || !readDOMProperty(video, "currentSrc") || readDOMProperty(video, "textTracks").length))
        return;
      const style = readDOMMethod(window, "getComputedStyle")(video);
      const value2 = readDOMMethod(style, "getPropertyValue");
      const geometry4 = properties.map(value2);
      if (pixelRatio === 3) {
        const root2 = readDOMProperty(video, "parentElement");
        const position2 = value2("position");
        if (!root2 || value2("display") !== "block" || !["static", "absolute"].includes(position2) || position2 === "absolute" && readDOMProperty(video, "offsetParent") !== root2 || !ordinaryVideoPaint(value2) || intrinsicWidth > 2048 || intrinsicHeight > 2048 || intrinsicWidth * intrinsicHeight > 1024 * 1024)
          return;
        const rect2 = readDOMMethod(video, "getBoundingClientRect")();
        const viewport2 = readDOMMethod(root2, "getBoundingClientRect")();
        if (![viewport2.left, viewport2.top, viewport2.right, viewport2.bottom].every(Number.isInteger) || rect2.width <= 0 || rect2.height <= 0 || rect2.left < viewport2.left || rect2.top < viewport2.top || rect2.right > viewport2.right || rect2.bottom > viewport2.bottom || !videoRootPhase(root2, viewport2, options, video))
          return;
        const integerBox = [rect2.left, rect2.top, rect2.right, rect2.bottom].every(Number.isInteger);
        const upsampledContain = integerBox ? void 0 : iPhoneUpsampledContain(geometry4, value2, rect2, viewport2, intrinsicWidth, intrinsicHeight);
        if (!integerBox && !upsampledContain)
          return;
        const bitmap2 = encodeFrame(video, true);
        if (!bitmap2.startsWith("data:image/png;"))
          return;
        const source2 = encodeFrame(video);
        candidate.raster = Object.assign({
          source: source2,
          bitmap: bitmap2,
          geometry: geometry4,
          intrinsicReadback: true
        }, upsampledContain ? { upsampledContain } : {});
        return source2;
      }
      const [cssWidth, cssHeight, cssX, cssY, fit, position] = geometry4;
      const axes = [cssWidth, cssHeight, cssX, cssY];
      const alignment = percentages.exec(position);
      if (!axes.every((axis) => pixels2.test(axis)) || !alignment || !["cover", "contain", "fill", "none", "scale-down"].includes(fit) || value2("position") !== "absolute" || value2("display") !== "block" || !ordinaryVideoPaint(value2) || ["top", "right", "bottom", "left"].some((side) => ["padding-" + side, "border-" + side + "-width"].some((name) => value2(name) !== "0px")) || ["top-left", "top-right", "bottom-left", "bottom-right"].some((corner) => value2(`border-${corner}-radius`) !== "0px"))
        return;
      const [width, height, x, y] = axes.map((axis) => parseFloat(axis));
      const root = readDOMProperty(video, "parentElement");
      if (!root || readDOMProperty(video, "offsetParent") !== root)
        return;
      const rect = readDOMMethod(video, "getBoundingClientRect")();
      const viewport = readDOMMethod(root, "getBoundingClientRect")();
      const { left, top } = rect;
      if (width <= 0 || height <= 0 || width * pixelRatio > 2048 || height * pixelRatio > 2048 || width * height * pixelRatio * pixelRatio > 1024 * 1024 || !nativeCrop && [width, height, x, y].every(Number.isInteger) || ![width, height, left, top].every((axis) => Number.isInteger(axis * pixelRatio)) || rect.width !== width || rect.height !== height || left - viewport.left !== x || top - viewport.top !== y)
        return;
      if (nativeCrop && (![
        viewport.left,
        viewport.top,
        viewport.width,
        viewport.height,
        x,
        y
      ].every(Number.isInteger) || x < 0 || y < 0 || x + width > viewport.width || y + height > viewport.height || !videoRootPhase(root, viewport, options, video)))
        return;
      let phase2;
      if (![x, y].every((axis) => Number.isInteger(axis * density))) {
        if (x < 0 || y < 0 || x + width > viewport.width || y + height > viewport.height)
          return;
        phase2 = videoRootPhase(root, viewport, options);
        if (!phase2)
          return;
      }
      const horizontalAlignment = Number(alignment[1]) / 100;
      const verticalAlignment = Number(alignment[2]) / 100;
      if (![horizontalAlignment, verticalAlignment].every(Number.isFinite))
        return;
      const keepIntrinsicSize = fit === "none" || fit === "scale-down" && intrinsicWidth <= width && intrinsicHeight <= height;
      let fitWidth = keepIntrinsicSize ? intrinsicWidth : width;
      let fitHeight = keepIntrinsicSize ? intrinsicHeight : height;
      if (!keepIntrinsicSize && fit !== "fill") {
        const widthLimitsFit = width * intrinsicHeight > height * intrinsicWidth === (fit === "cover");
        if (widthLimitsFit)
          fitHeight = layoutUnit(width * intrinsicHeight / intrinsicWidth);
        else
          fitWidth = layoutUnit(height * intrinsicWidth / intrinsicHeight);
      }
      const fitOffsetX = (width - fitWidth) * horizontalAlignment;
      const fitOffsetY = (height - fitHeight) * verticalAlignment;
      const offsetX = layoutUnit(fitOffsetX);
      const offsetY = layoutUnit(fitOffsetY);
      const snapX = Math.round(offsetX);
      const snapY = Math.round(offsetY);
      const snapWidth = Math.round(offsetX + fitWidth) - snapX;
      const snapHeight = Math.round(offsetY + fitHeight) - snapY;
      if (snapWidth <= 0 || snapHeight <= 0)
        return;
      const canvas = readDOMMethod(document, "createElement")("canvas");
      writeDOMProperty(canvas, "width", width * pixelRatio);
      writeDOMProperty(canvas, "height", height * pixelRatio);
      const ctx = readDOMMethod(canvas, "getContext")("2d", {
        willReadFrequently: true
      });
      if (!ctx)
        return;
      if (media)
        frame = new VideoFrame(video, { timestamp: 0 });
      const image = frame || video;
      ctx.scale(pixelRatio, pixelRatio);
      ctx.drawImage(image, snapX, snapY, snapWidth, snapHeight);
      const bitmap = readDOMMethod(canvas, "toDataURL")();
      if (!bitmap.startsWith("data:image/png;"))
        return;
      const source = encodeFrame(image);
      candidate.raster = Object.assign({
        source,
        bitmap,
        geometry: geometry4,
        phase: phase2
      }, nativeCrop ? { nativeCrop: true } : {});
      return source;
    } catch (_a) {
    } finally {
      frame === null || frame === void 0 ? void 0 : frame.close();
    }
  }
  function takeVideoRaster(options) {
    var _a;
    const raster = (_a = candidates.get(options)) === null || _a === void 0 ? void 0 : _a.raster;
    candidates.delete(options);
    return raster;
  }
  function matchVideoRaster(root, raster) {
    const image = root.firstElementChild;
    if (root.childElementCount === 1 && (image === null || image === void 0 ? void 0 : image.localName) === "img" && image.getAttribute("src") === raster.source && ordinaryVideoPaint((name) => image.style.getPropertyValue(name)) && properties.every((name, index) => image.style.getPropertyValue(name) === raster.geometry[index]))
      return image;
    return void 0;
  }

  // node_modules/html-to-image/es/clone-scroll-native.js
  var emptyPseudo = (style) => !readDOMProperty(style, "content") || readDOMProperty(style, "content") === "none" || readDOMProperty(style, "content") === "normal" || readDOMProperty(style, "display") === "none";
  function existingSnapTarget(original, clone, task, x, y, descendants) {
    var _a, _b, _c, _d, _e, _f;
    const options = task.options;
    if (options.onClone || options.onCloneNode || options.filter || ((_a = options.exclude) === null || _a === void 0 ? void 0 : _a.length) || options.includeStyleProperties != null || options.stylePropertiesForNode || ((_b = options.plugins) === null || _b === void 0 ? void 0 : _b.some((plugin) => plugin.transformClone)) || Object.keys(options.style || {}).length || options.width != null || options.height != null || ![x, y].every((value3) => Number.isInteger(value3) && value3 >= 0))
      return;
    const parent = (_c = Object.getOwnPropertyDescriptor(Node.prototype, "parentElement")) === null || _c === void 0 ? void 0 : _c.get;
    const getRoot = (_d = Object.getOwnPropertyDescriptor(Node.prototype, "getRootNode")) === null || _d === void 0 ? void 0 : _d.value;
    const getRects = (_e = Object.getOwnPropertyDescriptor(Element.prototype, "getClientRects")) === null || _e === void 0 ? void 0 : _e.value;
    const getRect = (_f = Object.getOwnPropertyDescriptor(Element.prototype, "getBoundingClientRect")) === null || _f === void 0 ? void 0 : _f.value;
    if (!parent || typeof getRoot !== "function" || typeof getRects !== "function" || typeof getRect !== "function")
      return;
    const box = (node) => {
      const rect = Reflect.apply(getRect, node, []);
      return {
        left: readDOMProperty(rect, "left"),
        top: readDOMProperty(rect, "top"),
        width: readDOMProperty(rect, "width"),
        height: readDOMProperty(rect, "height")
      };
    };
    const elementValue2 = (node, name) => {
      var _a2;
      const getter = (_a2 = Object.getOwnPropertyDescriptor(Element.prototype, name)) === null || _a2 === void 0 ? void 0 : _a2.get;
      return getter ? Reflect.apply(getter, node, []) : void 0;
    };
    const owner = readDOMProperty(original, "ownerDocument");
    const view = readDOMProperty(owner, "defaultView") || window;
    const computed = (node) => readDOMMethod(view, "getComputedStyle")(node);
    const value2 = (style, name) => readDOMMethod(style, "getPropertyValue")(name);
    let ancestor = original;
    while (ancestor) {
      if (elementValue2(ancestor, "namespaceURI") !== "http://www.w3.org/1999/xhtml" || elementValue2(ancestor, "assignedSlot") !== null || Reflect.apply(getRoot, ancestor, []) !== owner)
        return;
      const style = computed(ancestor);
      if ([
        "transform",
        "scale",
        "rotate",
        "translate",
        "perspective",
        "offset-path"
      ].some((name) => !["", "none"].includes(value2(style, name))) || !["", "normal", "1"].includes(value2(style, "zoom")))
        return;
      ancestor = Reflect.apply(parent, ancestor, []);
    }
    const sourceStyle = computed(original);
    if (!["block", "flow-root", "flex", "inline-flex"].includes(value2(sourceStyle, "display")) || value2(sourceStyle, "writing-mode") !== "horizontal-tb" || value2(sourceStyle, "direction") !== "ltr" || value2(sourceStyle, "content-visibility") !== "visible" || readDOMProperty(Reflect.apply(getRects, original, []), "length") !== 1)
      return;
    const viewport = box(original);
    const width = elementValue2(original, "clientWidth");
    const height = elementValue2(original, "clientHeight");
    const leftBorder = parseFloat(value2(sourceStyle, "border-left-width"));
    const topBorder = parseFloat(value2(sourceStyle, "border-top-width"));
    if (![
      viewport.left,
      viewport.top,
      viewport.width,
      viewport.height,
      width,
      height,
      leftBorder,
      topBorder
    ].every(Number.isInteger) || width <= 0 || height <= 0 || elementValue2(original, "clientLeft") !== leftBorder || elementValue2(original, "clientTop") !== topBorder)
      return;
    const children = copyDOMCollection(elementValue2(clone, "children"));
    const classes = new Set(copyDOMCollection(elementValue2(clone, "classList")));
    const privateClasses = children.filter((child) => elementValue2(child, "localName") === "style" && !task.getCloneSource(child)).map((sheet) => {
      var _a2;
      return (_a2 = /^\.([a-z0-9]+)::before\{/i.exec(readDOMProperty(sheet, "textContent") || "")) === null || _a2 === void 0 ? void 0 : _a2[1];
    }).filter((name) => name && classes.has(name));
    const privateClass = privateClasses.length === 1 ? privateClasses[0] : void 0;
    if (!privateClass)
      return;
    const ownerSelector = `.${CSS.escape(privateClass)}`;
    const qualifiedPath = (node) => {
      const parts2 = [];
      let current = node;
      while (current && current !== clone) {
        const ancestor2 = Reflect.apply(parent, current, []);
        const name = elementValue2(current, "localName");
        if (!ancestor2 || elementValue2(current, "namespaceURI") !== "http://www.w3.org/1999/xhtml" || name === "style")
          return;
        const siblings = copyDOMCollection(elementValue2(ancestor2, "children"));
        const index = siblings.slice(0, siblings.indexOf(current) + 1).filter((sibling) => elementValue2(sibling, "namespaceURI") === elementValue2(current, "namespaceURI") && elementValue2(sibling, "localName") === name).length;
        if (!index)
          return;
        parts2.unshift(`*|${CSS.escape(name)}:nth-of-type(${index})`);
        current = ancestor2;
      }
      return current === clone ? [ownerSelector, ...parts2].join(" > ") : void 0;
    };
    const retire = [];
    for (let index = 0; index < descendants.length; index += 1) {
      const node = descendants[index];
      const source = task.getCloneSource(node);
      if (!source || !readDOMProperty(node, "style"))
        continue;
      const selectors = [];
      const align = task.getInheritedStyleValue(source, "scroll-snap-align");
      if (align && align !== "none")
        selectors.push("");
      if (copyDOMCollection(elementValue2(node, "children")).some((child) => elementValue2(child, "localName") === "style")) {
        const sourceView = readDOMProperty(readDOMProperty(source, "ownerDocument"), "defaultView") || window;
        ["before", "after"].forEach((name) => {
          const pseudo = readDOMMethod(sourceView, "getComputedStyle")(source, `::${name}`);
          if (!emptyPseudo(pseudo) && !["", "none"].includes(readDOMProperty(pseudo, "scrollSnapAlign")))
            selectors.push(`::${name}`);
        });
      }
      if (!selectors.length)
        continue;
      const path3 = qualifiedPath(node);
      if (!path3)
        return;
      retire.push({
        node,
        rules: selectors.map((suffix2) => ({
          suffix: suffix2,
          text: `${path3}${suffix2}{scroll-snap-align:none!important;}`
        }))
      });
    }
    for (let index = 0; index < children.length; index += 1) {
      const target = children[index];
      const source = task.getCloneSource(target);
      if (!source || Reflect.apply(parent, source, []) !== original)
        continue;
      const name = elementValue2(source, "localName");
      if (elementValue2(source, "namespaceURI") !== "http://www.w3.org/1999/xhtml" || elementValue2(source, "assignedSlot") !== null || /^(html|body|fieldset|legend|button|details|summary|img|canvas|video|audio|iframe|embed|object|input|select|textarea)$/.test(name))
        continue;
      const style = computed(source);
      const copyStyle = readDOMProperty(target, "style");
      if (!["block", "inline-block"].includes(value2(style, "display")) || !["static", "relative"].includes(value2(style, "position")) || value2(style, "float") !== "none" || value2(style, "content-visibility") !== "visible" || [
        "transform",
        "scale",
        "rotate",
        "translate",
        "perspective",
        "offset-path"
      ].some((property3) => !["", "none"].includes(value2(style, property3))) || !["", "normal", "1"].includes(value2(style, "zoom")) || [
        "display",
        "position",
        "width",
        "height",
        "box-sizing",
        "top",
        "left",
        "right",
        "bottom",
        "transform",
        "scale",
        "translate",
        "rotate",
        "margin-top",
        "margin-right",
        "margin-bottom",
        "margin-left",
        "padding-top",
        "padding-right",
        "padding-bottom",
        "padding-left",
        "border-top-width",
        "border-right-width",
        "border-bottom-width",
        "border-left-width"
      ].some((property3) => value2(copyStyle, property3) !== value2(style, property3)) || readDOMProperty(Reflect.apply(getRects, source, []), "length") !== 1)
        continue;
      const rect = box(source);
      if (![rect.left, rect.top, rect.width, rect.height].every(Number.isInteger) || rect.width <= 0 || rect.height <= 0)
        continue;
      const sourceLeft = rect.left - viewport.left - leftBorder + x;
      const sourceTop = rect.top - viewport.top - topBorder + y;
      const left = sourceLeft - x;
      const top = sourceTop - y;
      const selector3 = qualifiedPath(target);
      if (!selector3)
        continue;
      return {
        target,
        ownerSelector,
        retire: retire.flatMap(({ node, rules }) => rules.filter(({ suffix: suffix2 }) => node !== target || suffix2).map(({ text }) => text)).join(""),
        // Font STYLE and SVG symbol nodes can be inserted before serialization.
        // They do not change this ordinary HTML target's same-type index.
        selector: selector3,
        left,
        top,
        right: width - rect.width - left,
        bottom: height - rect.height - top
      };
    }
  }
  function cloneNativeScroll(original, clone, task, x, y) {
    const style = readDOMProperty(clone, "style");
    const descendants = copyDOMCollection(readDOMMethod(clone, "querySelectorAll")("*"));
    const position = readDOMProperty(style, "position");
    const transform = readDOMProperty(style, "transform");
    const hasOwnPositioning = position && position !== "static" || transform && transform !== "none";
    const containsPositionedBox = hasOwnPositioning || descendants.some((child) => readOptionalDOMProperty(task.getCloneSource(child), "offsetParent") === original);
    const owner = readDOMProperty(original, "ownerDocument");
    const view = readDOMProperty(owner, "defaultView") || window;
    const before = readDOMMethod(view, "getComputedStyle")(original, "::before");
    const after = containsPositionedBox ? readDOMMethod(view, "getComputedStyle")(original, "::after") : void 0;
    const pseudo = emptyPseudo(before) ? "before" : after && emptyPseudo(after) ? "after" : void 0;
    const occupiedAfter = !pseudo ? after || readDOMMethod(view, "getComputedStyle")(original, "::after") : void 0;
    const existing = !pseudo && !emptyPseudo(before) && occupiedAfter && !emptyPseudo(occupiedAfter) ? existingSnapTarget(original, clone, task, x, y, descendants) : void 0;
    if (!pseudo && !existing || !containsPositionedBox && (!["block", "flow-root"].includes(readDOMProperty(style, "display")) || readDOMProperty(style, "writingMode") !== "horizontal-tb" || y < 0))
      return false;
    if (!existing)
      descendants.forEach((child) => {
        const source = task.getCloneSource(child);
        if (!source || !readDOMProperty(child, "style"))
          return;
        const align = task.getInheritedStyleValue(source, "scroll-snap-align");
        if (align && align !== "none")
          readDOMMethod(readDOMProperty(child, "style"), "setProperty")("scroll-snap-align", "none", "important");
        if (!copyDOMCollection(readDOMProperty(child, "children")).some((node) => readDOMProperty(node, "tagName") === "STYLE"))
          return;
        const sourceView = readDOMProperty(readDOMProperty(source, "ownerDocument"), "defaultView") || window;
        ["before", "after"].forEach((name) => {
          const value2 = readDOMMethod(sourceView, "getComputedStyle")(source, `::${name}`);
          if (!emptyPseudo(value2) && readDOMProperty(value2, "scrollSnapAlign") !== "none") {
            const id2 = uuid();
            readDOMMethod(readDOMProperty(child, "classList"), "add")(id2);
            task.addClonedStyle(`.${id2}::${name}{scroll-snap-align:none!important;}`);
          }
        });
      });
    if (existing) {
      const competing = [
        ["before", before],
        ["after", occupiedAfter]
      ].filter(([, value2]) => !["", "none"].includes(readDOMProperty(value2, "scrollSnapAlign")));
      if (competing.length) {
        task.addClonedStyle(competing.map(([name]) => `${existing.ownerSelector}::${name}{scroll-snap-align:none!important;}`).join(""), existing.ownerSelector);
      }
      const declarations2 = [
        ["scroll-snap-align", "start start"],
        ["scroll-margin-left", `${existing.left}px`],
        ["scroll-margin-right", `${existing.right}px`],
        ["scroll-margin-top", `${existing.top}px`],
        ["scroll-margin-bottom", `${existing.bottom}px`]
      ].map(([name, value2]) => `${name}:${value2}!important;`).join("");
      task.addClonedStyle(existing.retire + `${existing.selector}{${declarations2}}${existing.ownerSelector}{scroll-snap-type:both mandatory!important;scroll-padding:0px!important;scroll-behavior:auto!important;overflow-anchor:none!important;}`, existing.ownerSelector);
      return true;
    }
    const id = uuid();
    readDOMMethod(readDOMProperty(clone, "classList"), "add")(id);
    const number2 = (name) => parseFloat(task.getInheritedStyleValue(original, name)) || 0;
    const gutterLeft = readDOMProperty(original, "clientLeft") - Math.round(number2("border-left-width"));
    const gutterRight = readDOMProperty(original, "offsetWidth") - readDOMProperty(original, "clientWidth") - readDOMProperty(original, "clientLeft") - Math.round(number2("border-right-width"));
    const gutterTop = readDOMProperty(original, "clientTop") - Math.round(number2("border-top-width"));
    const gutterBottom = readDOMProperty(original, "offsetHeight") - readDOMProperty(original, "clientHeight") - readDOMProperty(original, "clientTop") - Math.round(number2("border-bottom-width"));
    const horizontal = readDOMProperty(style, "writingMode") === "horizontal-tb";
    const xFromEnd = horizontal ? readDOMProperty(style, "direction") === "rtl" : readDOMProperty(style, "writingMode").endsWith("-rl");
    const yFromEnd = !horizontal && readDOMProperty(style, "direction") === "rtl";
    const originX = xFromEnd ? -gutterRight : gutterLeft;
    const originY = yFromEnd ? -gutterBottom : gutterTop;
    let declarations;
    if (pseudo === "before" && !hasOwnPositioning && horizontal && !xFromEnd && x >= 0 && y >= 0 && ["block", "flow-root"].includes(readDOMProperty(style, "display")) && original === readDOMProperty(owner, "body") && readDOMProperty(owner, "scrollingElement") === readDOMProperty(owner, "documentElement")) {
      const left = number2("padding-left") + originX - x;
      const right = number2("padding-right") + x - originX;
      const top = number2("padding-top") + originY - y;
      const bottom = readDOMProperty(original, "clientHeight") - top;
      declarations = `position:relative!important;display:block!important;float:none!important;width:100%!important;height:0!important;margin:0!important;scroll-margin-left:${left}px!important;scroll-margin-right:${right}px!important;scroll-margin-top:${top}px!important;scroll-margin-bottom:${bottom}px!important;`;
    } else if (containsPositionedBox) {
      declarations = `position:absolute!important;left:0!important;top:0!important;width:100%!important;height:100%!important;margin:0!important;scroll-margin-left:${originX - x}px!important;scroll-margin-right:${x - originX}px!important;scroll-margin-top:${originY - y}px!important;scroll-margin-bottom:${y - originY}px!important;`;
    } else {
      const left = number2("padding-left");
      const right = number2("padding-right");
      const top = number2("padding-top");
      declarations = `display:block!important;float:left!important;width:100%!important;height:1px!important;margin:0 -100% -1px 0!important;overflow:hidden!important;scroll-margin-left:${left + originX - x}px!important;scroll-margin-right:${x + right - originX}px!important;scroll-margin-top:${top - y}px!important;scroll-margin-bottom:${y + readDOMProperty(original, "clientHeight") - top - 1}px!important;`;
    }
    task.addClonedStyle(`.${id}::${pseudo}{all:initial!important;content:""!important;scroll-snap-align:start start!important;${declarations}}`);
    readDOMMethod(style, "setProperty")("scroll-snap-type", "both mandatory", "important");
    readDOMMethod(style, "setProperty")("scroll-padding", "0px", "important");
    readDOMMethod(style, "setProperty")("scroll-behavior", "auto", "important");
    readDOMMethod(style, "setProperty")("overflow-anchor", "none", "important");
    return true;
  }

  // node_modules/html-to-image/es/clone-scroll.js
  function cloneScrollState(nativeNode, clonedNode, options, scrollLeft = readDOMProperty(nativeNode, "scrollLeft"), scrollTop = readDOMProperty(nativeNode, "scrollTop")) {
    if (!scrollLeft && !scrollTop)
      return;
    const children = copyDOMCollection(readDOMProperty(clonedNode, "children"));
    const hasDirectText = copyDOMCollection(readDOMProperty(clonedNode, "childNodes")).some((child) => {
      var _a;
      return readDOMProperty(child, "nodeType") === Node.TEXT_NODE && ((_a = readDOMProperty(child, "textContent")) === null || _a === void 0 ? void 0 : _a.trim());
    });
    const hasInline = children.some((child) => readDOMProperty(readDOMProperty(child, "style"), "display").startsWith("inline"));
    const task = getTask(options);
    const descendants = copyDOMCollection(readDOMMethod(clonedNode, "querySelectorAll")("*"));
    const positioned = descendants.filter((child) => ["fixed", "absolute"].includes(readOptionalDOMProperty(readDOMProperty(child, "style"), "position")));
    const fixed = positioned.filter((child) => readDOMProperty(readDOMProperty(child, "style"), "position") === "fixed");
    const original = (task === null || task === void 0 ? void 0 : task.getCloneSource(clonedNode)) || nativeNode;
    const hasSticky = descendants.some((child) => readOptionalDOMProperty(readDOMProperty(child, "style"), "position") === "sticky");
    const hasExternalAbsolute = positioned.some((element) => {
      if (readDOMProperty(readDOMProperty(element, "style"), "position") !== "absolute")
        return false;
      const source = task === null || task === void 0 ? void 0 : task.getCloneSource(element);
      const anchor = readOptionalDOMProperty(source, "offsetParent");
      return !anchor || !(task === null || task === void 0 ? void 0 : task.hasClonedSource(anchor));
    });
    if (task && original === nativeNode && !hasExternalAbsolute && cloneNativeScroll(nativeNode, clonedNode, task, scrollLeft, scrollTop))
      return;
    const shiftMargins = (element, left, top) => {
      const style = readDOMProperty(element, "style");
      const margins = [
        ["margin-left", -left],
        ["margin-right", left],
        ["margin-top", -top],
        ["margin-bottom", top]
      ];
      margins.forEach(([property3, delta]) => {
        if (!delta)
          return;
        const value2 = readDOMMethod(style, "getPropertyValue")(property3) || "0px";
        readDOMMethod(style, "setProperty")(property3, `calc(${value2} ${delta < 0 ? "-" : "+"} ${Math.abs(delta)}px)`, "important");
      });
    };
    const shiftPositioned = (element) => {
      const source = task === null || task === void 0 ? void 0 : task.getCloneSource(element);
      if (readOptionalDOMProperty(source, "offsetParent") !== original)
        return;
      const style = readDOMProperty(element, "style");
      const shift = (start, end, amount) => {
        if (!amount)
          return;
        const value2 = readDOMMethod(style, "getPropertyValue")(start);
        const opposite = readDOMMethod(style, "getPropertyValue")(end);
        if (value2 && value2 !== "auto") {
          readDOMMethod(style, "setProperty")(start, `calc(${value2} - ${amount}px)`, "important");
          readDOMMethod(style, "setProperty")(end, "auto", "important");
        } else if (opposite && opposite !== "auto") {
          readDOMMethod(style, "setProperty")(end, `calc(${opposite} + ${amount}px)`, "important");
        }
      };
      shift("left", "right", scrollLeft);
      shift("top", "bottom", scrollTop);
    };
    if (task && positioned.length && !hasDirectText && ["flex", "inline-flex"].includes(readDOMProperty(readDOMProperty(clonedNode, "style"), "display")) && readDOMProperty(readDOMProperty(clonedNode, "style"), "writingMode") === "horizontal-tb" && !hasSticky && children.every((child) => {
      const style = readDOMProperty(child, "style");
      return readDOMProperty(style, "display") !== "contents" && (!scrollLeft || readDOMProperty(style, "marginLeft") !== "auto" && readDOMProperty(style, "marginRight") !== "auto") && (!scrollTop || readDOMProperty(style, "marginTop") !== "auto" && readDOMProperty(style, "marginBottom") !== "auto");
    })) {
      children.forEach((child) => {
        const style = readDOMProperty(child, "style");
        if (["fixed", "absolute"].includes(readDOMProperty(style, "position")))
          return;
        shiftMargins(child, scrollLeft, scrollTop);
      });
      positioned.forEach(shiftPositioned);
      writeDOMProperty(readDOMProperty(clonedNode, "style"), "overflow", "hidden");
      return;
    }
    const canShiftBlockX = !scrollLeft || !hasDirectText && !hasInline && !hasSticky && children.every((child) => {
      const style = readDOMProperty(child, "style");
      if (readDOMProperty(child, "tagName") === "STYLE" && !readDOMProperty(style, "display"))
        return true;
      return ["fixed", "absolute"].includes(readDOMProperty(style, "position")) || ["block", "flow-root", "flex", "grid", "table", "none"].includes(readDOMProperty(style, "display")) && (!readDOMProperty(style, "cssFloat") || readDOMProperty(style, "cssFloat") === "none") && readDOMProperty(style, "marginLeft") !== "auto" && readDOMProperty(style, "marginRight") !== "auto";
    });
    if (task && (hasDirectText || hasInline || positioned.length) && canShiftBlockX && !hasExternalAbsolute && scrollTop >= 0 && readDOMProperty(readDOMProperty(clonedNode, "style"), "display") === "block" && readDOMProperty(readDOMProperty(clonedNode, "style"), "writingMode") === "horizontal-tb") {
      const view = readDOMProperty(readDOMProperty(original, "ownerDocument"), "defaultView") || window;
      const before = readDOMMethod(view, "getComputedStyle")(original, "::before");
      const after = scrollLeft ? readDOMMethod(view, "getComputedStyle")(original, "::after") : void 0;
      const empty = (style) => !readDOMProperty(style, "content") || readDOMProperty(style, "content") === "none" || readDOMProperty(style, "content") === "normal" || readDOMProperty(style, "display") === "none";
      const supported = (style) => empty(style) || ["block", "flow-root", "flex", "grid"].includes(readDOMProperty(style, "display")) && (!scrollLeft || readDOMProperty(style, "marginLeft") !== "auto" && readDOMProperty(style, "marginRight") !== "auto");
      if (supported(before) && (!after || supported(after))) {
        let beforeDeclarations = "";
        if (scrollTop) {
          const margin = readDOMProperty(before, "marginTop") === "auto" ? "0px" : readDOMProperty(before, "marginTop") || "0px";
          beforeDeclarations = empty(before) ? `all:initial!important;content:""!important;display:block!important;height:1px!important;margin:${-scrollTop - 1}px 0 0!important;overflow:hidden!important;` : `margin-top:calc(${margin} - ${scrollTop}px)!important;`;
        }
        const pseudoX = (style) => scrollLeft && !empty(style) ? `margin-left:calc(${readDOMProperty(style, "marginLeft") || "0px"} - ${scrollLeft}px)!important;margin-right:calc(${readDOMProperty(style, "marginRight") || "0px"} + ${scrollLeft}px)!important;` : "";
        beforeDeclarations += pseudoX(before);
        const afterDeclarations = after ? pseudoX(after) : "";
        if (beforeDeclarations || afterDeclarations) {
          const className = uuid();
          readDOMMethod(readDOMProperty(clonedNode, "classList"), "add")(className);
          if (beforeDeclarations)
            task.addClonedStyle(`.${className}::before { ${beforeDeclarations} }`);
          if (afterDeclarations)
            task.addClonedStyle(`.${className}::after { ${afterDeclarations} }`);
        }
        if (scrollLeft)
          children.forEach((child) => {
            const element = child;
            if (!["fixed", "absolute"].includes(readDOMProperty(readDOMProperty(element, "style"), "position")))
              shiftMargins(element, scrollLeft, 0);
          });
        positioned.forEach(shiftPositioned);
        writeDOMProperty(readDOMProperty(clonedNode, "style"), "overflow", "hidden");
        return;
      }
    }
    if (scrollLeft === 0 && scrollTop > 0 && readDOMProperty(readDOMProperty(clonedNode, "style"), "display") === "block" && !hasDirectText && children.some((child) => readDOMProperty(readDOMProperty(child, "style"), "position") === "sticky") && children.every((child) => {
      const childStyle = readDOMProperty(child, "style");
      const display = readDOMProperty(childStyle, "display");
      const position = readDOMProperty(childStyle, "position");
      return !display.startsWith("inline") && display !== "contents" && position !== "absolute";
    })) {
      const firstFlowChild = children.find((child) => {
        const style = readDOMProperty(child, "style");
        return readDOMProperty(style, "display") !== "none" && readDOMProperty(style, "position") !== "fixed";
      });
      const margin = firstFlowChild && readDOMProperty(readDOMProperty(firstFlowChild, "style"), "marginTop") || "0px";
      if (firstFlowChild && margin !== "auto") {
        writeDOMProperty(readDOMProperty(firstFlowChild, "style"), "marginTop", `calc(${margin} - ${scrollTop}px)`);
        fixed.forEach(shiftPositioned);
        writeDOMProperty(readDOMProperty(clonedNode, "style"), "overflow", "hidden");
        return;
      }
    }
    const isSupportedSticky = (child, index) => {
      const style = readDOMProperty(child, "style");
      return index === 0 && scrollLeft === 0 && readDOMProperty(style, "position") === "sticky" && parseFloat(readDOMProperty(style, "top")) === 0 && (!readDOMProperty(style, "bottom") || readDOMProperty(style, "bottom") === "auto");
    };
    const hasUnsupportedPosition = children.some((child, index) => {
      const style = readDOMProperty(child, "style");
      return readDOMProperty(style, "position") === "sticky" && !isSupportedSticky(child, index) || readDOMProperty(style, "display") === "inline";
    });
    if (hasDirectText || hasUnsupportedPosition)
      return;
    const x = -scrollLeft;
    const y = -scrollTop;
    children.forEach((child, index) => {
      const element = child;
      if (readDOMProperty(readDOMProperty(element, "style"), "position") === "fixed") {
        shiftPositioned(element);
        if (!readDOMProperty(readDOMProperty(element, "style"), "zIndex") || readDOMProperty(readDOMProperty(element, "style"), "zIndex") === "auto") {
          writeDOMProperty(readDOMProperty(element, "style"), "zIndex", "1");
        }
        return;
      }
      if (isSupportedSticky(child, index)) {
        if (!readDOMProperty(readDOMProperty(element, "style"), "zIndex") || readDOMProperty(readDOMProperty(element, "style"), "zIndex") === "auto") {
          writeDOMProperty(readDOMProperty(element, "style"), "zIndex", "1");
        }
        return;
      }
      const transform = readDOMProperty(readDOMProperty(element, "style"), "transform");
      writeDOMProperty(readDOMProperty(element, "style"), "transform", `translate(${x}px, ${y}px) ${transform && transform !== "none" ? transform : ""}`.trim());
    });
    writeDOMProperty(readDOMProperty(clonedNode, "style"), "overflow", "hidden");
  }

  // node_modules/html-to-image/es/document-viewport.js
  function setOverflow(style, x, y) {
    const remove = readDOMMethod(style, "removeProperty");
    remove("overflow-inline");
    remove("overflow-block");
    const set = readDOMMethod(style, "setProperty");
    set("overflow-x", x, "important");
    set("overflow-y", y, "important");
  }
  function viewportOverflow(value2) {
    return value2 === "visible" ? "auto" : value2 === "clip" ? "hidden" : value2;
  }
  function prepareDocumentViewport(source, options) {
    var _a, _b;
    if (options.includeStyleProperties || options.stylePropertiesForNode)
      return;
    const owner = readDOMProperty(source, "ownerDocument");
    if (source !== readDOMProperty(owner, "documentElement") || source !== readDOMProperty(owner, "scrollingElement") || readDOMProperty(owner, "compatMode") !== "CSS1Compat") {
      return;
    }
    const view = readDOMProperty(owner, "defaultView");
    const body = readDOMProperty(owner, "body");
    if (!view || !body || readDOMProperty(body, "parentElement") !== source) {
      return;
    }
    const width = readDOMProperty(view, "innerWidth");
    const height = readDOMProperty(view, "innerHeight");
    if (options.width != null && options.width !== width || options.height != null && options.height !== height) {
      return;
    }
    const computed = readDOMMethod(view, "getComputedStyle");
    const rootValue = readDOMMethod(computed(source), "getPropertyValue");
    const bodyValue = readDOMMethod(computed(body), "getPropertyValue");
    const direction = rootValue("direction");
    const clientWidth = readDOMProperty(source, "clientWidth");
    const clientHeight = readDOMProperty(source, "clientHeight");
    const rootX = rootValue("overflow-x");
    const rootY = rootValue("overflow-y");
    const gutter = rootValue("scrollbar-gutter");
    const stable = gutter.includes("stable");
    const contentWidth = parseFloat(rootValue("width"));
    const overflowFromBody = rootX === "visible" && rootY === "visible";
    const bodyX = bodyValue("overflow-x");
    const bodyY = bodyValue("overflow-y");
    const bodyNeedsReset = overflowFromBody && (bodyX !== "visible" || bodyY !== "visible");
    const untransformed = (value2) => ["transform", "translate", "rotate", "scale"].every((name) => ["", "none"].includes(value2(name)));
    if (rootValue("display") !== "block" || bodyValue("display") !== "block" || rootValue("writing-mode") !== "horizontal-tb" || rootValue("contain") !== "none" || bodyValue("contain") !== "none" || rootValue("background-image") !== "none" || bodyValue("background-image") !== "none" || !untransformed(rootValue) || !["", "normal", "1"].includes(rootValue("zoom")) || ["margin", "padding", "border-width", "border-radius"].some((name) => rootValue(name) !== "0px")) {
      return;
    }
    const scrollHeight = readDOMProperty(source, "scrollHeight");
    const scrollWidth = readDOMProperty(source, "scrollWidth");
    const scrollX = readDOMProperty(view, "scrollX");
    const scrollY = readDOMProperty(view, "scrollY");
    const rootBox = readDOMMethod(source, "getBoundingClientRect")();
    const initialLeft = readDOMProperty(rootBox, "left") + scrollX;
    const initialTop = readDOMProperty(rootBox, "top") + scrollY;
    const documentHeight = parseFloat(rootValue("height"));
    const topLevel = readDOMProperty(view, "top") === view;
    const rtl = direction === "rtl";
    const authorChangesClone = Boolean(options.onClone || options.onCloneNode || ((_a = options.plugins) === null || _a === void 0 ? void 0 : _a.some(({ transformClone }) => transformClone)) || Object.keys(options.style || {}).length || options.backgroundColor);
    const navigator2 = readDOMProperty(view, "navigator");
    const userAgent = readDOMProperty(navigator2, "userAgent");
    const visualViewport = readDOMProperty(view, "visualViewport");
    const staticRoot = rootValue("position") === "static" && ["top", "right", "bottom", "left"].every((name) => rootValue(name) === "auto");
    const noHorizontalRange = height === clientHeight && scrollWidth === clientWidth && scrollX === 0;
    const noVerticalRange = width === clientWidth && scrollHeight === clientHeight && scrollY === 0;
    const hasHorizontalScrollbar = height > clientHeight && scrollWidth > clientWidth;
    const macWebKitClassicViewport = topLevel && stable && initialLeft === 0 && contentWidth === clientWidth && (width > clientWidth && scrollHeight > clientHeight && (noHorizontalRange || hasHorizontalScrollbar) || noVerticalRange && hasHorizontalScrollbar) && visualViewport && readDOMProperty(visualViewport, "scale") === 1 && readDOMProperty(visualViewport, "offsetLeft") === 0 && readDOMProperty(visualViewport, "offsetTop") === 0 && readDOMProperty(navigator2, "platform").startsWith("Mac") && readDOMProperty(navigator2, "maxTouchPoints") === 0 && supportedSafari272(userAgent, readDOMProperty(navigator2, "vendor"));
    const macWebKitBothEdges = macWebKitClassicViewport && gutter === "stable both-edges" && width > clientWidth && (width - clientWidth) % 2 === 0;
    const trailingLeft = macWebKitBothEdges ? (width - clientWidth) / 2 : initialLeft;
    const trailingScrollbar = (macWebKitBothEdges || (topLevel ? rtl || stable : stable && !rtl && bodyValue("direction") === "ltr") && /\b(?:HeadlessChrome|Chrome)\/\d+/.test(userAgent)) && !authorChangesClone && (!bodyNeedsReset || gutter === "stable both-edges" && bodyX === "auto" && bodyY === "auto") && staticRoot && [contentWidth, documentHeight, initialLeft, scrollX, scrollY].every(Number.isInteger) && contentWidth > 0 && contentWidth < width && scrollWidth >= clientWidth && scrollHeight >= clientHeight && (rtl ? scrollX <= 0 : scrollX >= 0) && scrollY >= 0 && initialTop === 0 && (gutter === "stable both-edges" ? trailingLeft > 0 && contentWidth + trailingLeft * 2 === width : initialLeft === 0 && (stable ? contentWidth <= clientWidth : contentWidth === clientWidth)) ? {
      rtl,
      topLevel,
      left: trailingLeft,
      inlineSnapInset: macWebKitBothEdges ? 0 : trailingLeft,
      contentWidth,
      documentHeight,
      clientWidth,
      clientHeight,
      scrollWidth,
      scrollHeight,
      scrollX,
      scrollY,
      gutter
    } : void 0;
    const macWebKitOrdinaryGutter = macWebKitClassicViewport && (gutter === "stable" || noVerticalRange) && staticRoot && (!bodyNeedsReset || bodyX === "auto" && bodyY === "auto");
    const stableUsesOrdinaryViewport = stable && !authorChangesClone && initialLeft === 0 && initialTop === 0 && (macWebKitOrdinaryGutter || contentWidth === width && clientWidth === width && clientHeight === height);
    if (!trailingScrollbar && (stable && !stableUsesOrdinaryViewport || Math.round(contentWidth) !== clientWidth))
      return;
    const scrollsVertically = scrollHeight > clientHeight;
    if (!bodyNeedsReset && scrollsVertically && Math.round(parseFloat(rootValue("height"))) < scrollHeight) {
      return;
    }
    if (bodyNeedsReset && options.onCloneNode)
      return;
    const marginRight = parseFloat(bodyValue("margin-right"));
    let bodyMarginRight;
    if (direction === "ltr" && marginRight > 0 && !options.onCloneNode && bodyValue("position") === "static" && untransformed(bodyValue) && ["", "normal", "1"].includes(bodyValue("zoom"))) {
      const box = readDOMMethod(body, "getBoundingClientRect")();
      const bodyRight = readDOMProperty(box, "right") + scrollX;
      if (bodyRight <= scrollWidth && Math.round(bodyRight + marginRight) > scrollWidth) {
        bodyMarginRight = scrollWidth - bodyRight;
      }
    }
    const bodyColor = bodyValue("background-color");
    const useBodyColor = rootValue("background-color") === "rgba(0, 0, 0, 0)" && bodyColor !== "rgba(0, 0, 0, 0)" && !options.backgroundColor && !options.onClone && !options.onCloneNode && !((_b = options.plugins) === null || _b === void 0 ? void 0 : _b.some(({ transformClone }) => transformClone)) && !Object.keys(options.style || {}).some((name) => name.startsWith("background"));
    const fixedViewport = direction === "rtl" && width > clientWidth ? { left: width - clientWidth, width: clientWidth, height: clientHeight } : void 0;
    return {
      width,
      height,
      overflowX: viewportOverflow(overflowFromBody ? bodyX : rootX),
      overflowY: viewportOverflow(overflowFromBody ? bodyY : rootY),
      bodyNeedsReset,
      bodyMarginRight,
      fixedViewport,
      trailingScrollbar,
      anchorAbsoluteDescendants: (!!fixedViewport || scrollX !== 0 || scrollY !== 0) && staticRoot,
      backgroundColor: useBodyColor ? bodyColor : void 0
    };
  }
  function normalizeDocumentViewport(copy, viewport) {
    const body = readDOMMethod(copy, "querySelector")("body");
    if (!body || readDOMProperty(body, "parentElement") !== copy)
      return;
    const rootStyle = readDOMProperty(copy, "style");
    const bodyStyle = readDOMProperty(body, "style");
    setOverflow(rootStyle, viewport.overflowX, viewport.overflowY);
    if (viewport.bodyNeedsReset) {
      setOverflow(bodyStyle, "visible", "visible");
    }
    if (viewport.bodyMarginRight != null) {
      readDOMMethod(bodyStyle, "removeProperty")("margin-right");
      readDOMMethod(bodyStyle, "setProperty")("margin-right", `${viewport.bodyMarginRight}px`, "important");
    }
    if (viewport.backgroundColor) {
      readDOMMethod(rootStyle, "setProperty")("background-color", viewport.backgroundColor, "important");
      readDOMMethod(bodyStyle, "setProperty")("background-color", "transparent", "important");
    }
  }
  function wrapDocumentViewport(copy, viewport) {
    if (viewport === null || viewport === void 0 ? void 0 : viewport.trailingScrollbar)
      return wrapTrailingScrollbar(copy, viewport);
    if (!(viewport === null || viewport === void 0 ? void 0 : viewport.fixedViewport))
      return copy;
    const { left, width, height } = viewport.fixedViewport;
    const create = readDOMMethod(readDOMProperty(copy, "ownerDocument"), "createElementNS");
    const namespace4 = "http://www.w3.org/1999/xhtml";
    const fixed = create(namespace4, "div");
    const scroll = create(namespace4, "div");
    const reset = "all:initial!important;display:block!important;direction:ltr!important;";
    writeDOMProperty(readDOMProperty(fixed, "style"), "cssText", `${reset}position:relative!important;left:${left}px!important;transform:translate(0px,0px)!important;width:${width}px!important;height:${height}px!important;`);
    writeDOMProperty(readDOMProperty(scroll, "style"), "cssText", `${reset}margin-left:${-left}px!important;width:${viewport.width}px!important;height:${viewport.height}px!important;`);
    readDOMMethod(scroll, "appendChild")(copy);
    readDOMMethod(fixed, "appendChild")(scroll);
    return fixed;
  }
  function wrapTrailingScrollbar(copy, viewport) {
    const measure = viewport.trailingScrollbar;
    const { width, height, overflowX, overflowY } = viewport;
    const { rtl, topLevel, left, inlineSnapInset, contentWidth, documentHeight, clientWidth, clientHeight, scrollWidth, scrollHeight, scrollX, scrollY, gutter, scrollbarClass } = measure;
    const create = readDOMMethod(readDOMProperty(copy, "ownerDocument"), "createElementNS");
    const make = (css) => {
      const node = create("http://www.w3.org/1999/xhtml", "div");
      writeDOMProperty(readDOMProperty(node, "style"), "cssText", css);
      return node;
    };
    const reset = "all:initial!important;display:block!important;direction:ltr!important;";
    const fixed = make(`${reset}position:relative!important;left:${left}px!important;transform:translate(0,0)!important;width:${contentWidth}px!important;height:${clientHeight}px!important;`);
    const backdrop = make(`${reset}position:relative!important;left:${-left}px!important;width:${width}px!important;height:${height}px!important;`);
    const rootStyle = readDOMProperty(copy, "style");
    const read = readDOMMethod(rootStyle, "getPropertyValue");
    const set = readDOMMethod(rootStyle, "setProperty");
    const scrollport = make(`${reset}position:relative!important;width:${width}px!important;height:${height}px!important;scroll-snap-type:both mandatory!important;overflow-anchor:none!important;`);
    const scrollportStyle = readDOMProperty(scrollport, "style");
    const setScrollport = readDOMMethod(scrollportStyle, "setProperty");
    readDOMMethod(topLevel ? readDOMProperty(backdrop, "style") : scrollportStyle, "setProperty")("background-color", read("background-color"), "important");
    setOverflow(scrollportStyle, overflowX, overflowY);
    setScrollport("scrollbar-gutter", gutter, "important");
    ["scrollbar-width", "scrollbar-color"].forEach((name) => {
      const value2 = read(name);
      if (value2)
        setScrollport(name, value2, "important");
    });
    if (scrollbarClass)
      readDOMMethod(readDOMProperty(scrollport, "classList"), "add")(scrollbarClass);
    const right = left + contentWidth + width - clientWidth;
    if (left || right < width)
      setScrollport("clip-path", `polygon(${left}px 0,${right}px 0,${right}px ${clientHeight}px,100% ${clientHeight}px,100% 100%,0 100%,0 ${clientHeight}px,${left}px ${clientHeight}px)`, "important");
    const layout = make(`${reset}display:flow-root!important;overflow:clip!important;position:relative!important;width:${scrollWidth}px!important;height:${scrollHeight}px!important;`);
    const origin = rtl ? scrollWidth - contentWidth : 0;
    const beyondScrollEnd = Math.max(0, origin + scrollX - (scrollWidth - clientWidth));
    set("position", "relative", "important");
    set("display", "flow-root", "important");
    set("left", `${origin - beyondScrollEnd}px`, "important");
    set("width", `${contentWidth}px`, "important");
    set("height", `${documentHeight}px`, "important");
    set("background-color", "transparent", "important");
    set("scrollbar-gutter", "auto", "important");
    setOverflow(rootStyle, "visible", "visible");
    const anchor = make(`${reset}position:absolute!important;left:${origin + scrollX - inlineSnapInset}px!important;top:${scrollY}px!important;width:1px!important;height:1px!important;scroll-snap-align:start start!important;`);
    readDOMMethod(layout, "appendChild")(copy);
    const append = readDOMMethod(scrollport, "append");
    append(layout, anchor);
    readDOMMethod(backdrop, "appendChild")(scrollport);
    readDOMMethod(fixed, "appendChild")(backdrop);
    return fixed;
  }

  // node_modules/html-to-image/es/clone-fragments.js
  function nodeValue(node, key) {
    var _a;
    const get2 = (_a = Object.getOwnPropertyDescriptor(Node.prototype, key)) === null || _a === void 0 ? void 0 : _a.get;
    return get2 ? Reflect.apply(get2, node, []) : void 0;
  }
  function elementValue(node, key) {
    var _a;
    const get2 = (_a = Object.getOwnPropertyDescriptor(Element.prototype, key)) === null || _a === void 0 ? void 0 : _a.get;
    return get2 ? Reflect.apply(get2, node, []) : void 0;
  }
  function rootNode(node) {
    var _a;
    const method2 = (_a = Object.getOwnPropertyDescriptor(Node.prototype, "getRootNode")) === null || _a === void 0 ? void 0 : _a.value;
    return typeof method2 === "function" ? Reflect.apply(method2, node, []) : void 0;
  }
  function cloneFragmentedBlockSize(source, copy, sourceStyle, selected, isRoot) {
    var _a;
    if (isRoot)
      return;
    const height = selected == null || selected.includes("height");
    const blockSize = selected == null || selected.includes("block-size");
    if (!height && !blockSize)
      return;
    const value2 = (name) => readDOMMethod(sourceStyle, "getPropertyValue")(name);
    const localName = elementValue(source, "localName");
    if (elementValue(source, "namespaceURI") !== "http://www.w3.org/1999/xhtml" || !localName || // Replaced elements and HTML internal content boxes cannot be inferred
    // from display:block alone. Ordinary section/p/div containers share the
    // same geometry guard; no fixture-specific tag is required.
    /^(html|body|fieldset|legend|button|details|summary|img|canvas|video|audio|iframe|embed|object|input|select|textarea)$/.test(localName) || value2("display") !== "block" || value2("writing-mode") !== "horizontal-tb" || value2("overflow-x") !== "visible" || value2("overflow-y") !== "visible" || (value2("box-decoration-break") || value2("-webkit-box-decoration-break")) !== "slice" || [
      "padding-top",
      "padding-bottom",
      "border-top-width",
      "border-bottom-width"
    ].some((name) => parseFloat(value2(name)) !== 0))
      return;
    const getRects = (_a = Object.getOwnPropertyDescriptor(Element.prototype, "getClientRects")) === null || _a === void 0 ? void 0 : _a.value;
    if (typeof getRects !== "function")
      return;
    const rects = Reflect.apply(getRects, source, []);
    if (readDOMProperty(rects, "length") < 2)
      return;
    const width = elementValue(source, "clientWidth");
    if (width == null || width <= 0)
      return;
    let total = 0;
    for (let i = 0; i < readDOMProperty(rects, "length"); i += 1) {
      const rect = readDOMProperty(rects, i);
      const fragmentHeight = readDOMProperty(rect, "height");
      if (readDOMProperty(rect, "width") !== width || !Number.isFinite(fragmentHeight) || fragmentHeight <= 0)
        return;
      total += fragmentHeight;
    }
    if (!Number.isFinite(total) || total === parseFloat(value2("height")))
      return;
    let multiColumn = false;
    let current = source;
    while (current) {
      const root = rootNode(current);
      if (elementValue(current, "namespaceURI") !== "http://www.w3.org/1999/xhtml" || // The measured reconstruction domain is light DOM. Do not infer the
      // absence of geometry in a slot/shadow path we have not established.
      elementValue(current, "assignedSlot") !== null || !root || nodeValue(root, "nodeType") !== Node.DOCUMENT_NODE)
        return;
      const ownerDocument = nodeValue(current, "ownerDocument");
      if (!ownerDocument)
        return;
      const style2 = current === source ? sourceStyle : readDOMMethod(readDOMProperty(ownerDocument, "defaultView") || window, "getComputedStyle")(current);
      const property3 = (name) => readDOMMethod(style2, "getPropertyValue")(name);
      if (current !== source && (!["", "auto"].includes(property3("column-count")) || !["", "auto"].includes(property3("column-width"))))
        multiColumn = true;
      if ([
        "transform",
        "scale",
        "rotate",
        "translate",
        "perspective",
        "offset-path"
      ].some((name) => !["", "none"].includes(property3(name))) || !["", "normal", "1"].includes(property3("zoom")))
        return;
      current = nodeValue(current, "parentElement") || null;
    }
    if (!multiColumn)
      return;
    const style = readDOMProperty(copy, "style");
    if (height)
      readDOMMethod(style, "setProperty")("height", `${total}px`);
    if (blockSize)
      readDOMMethod(style, "setProperty")("block-size", `${total}px`);
  }

  // node_modules/html-to-image/es/nested-block-size.js
  var sizes = ["height", "block-size"];
  var value = (style, name) => readDOMMethod(style, "getPropertyValue")(name);
  var number = (style, name) => parseFloat(value(style, name));
  var noMargins = { positive: 0, negative: 0 };
  var includeMargin = (margins, margin) => ({
    positive: Math.max(margins.positive, margin),
    negative: Math.min(margins.negative, margin)
  });
  var textHasLine = (node, parent) => {
    const text = nodeProperty(node, "textContent") || "";
    return /[^\t\n\f\r ]/.test(text) || text !== "" && !["normal", "nowrap"].includes(value(parent, "white-space"));
  };
  var afterBox = (node, computed) => !["none", "normal"].includes(value(computed(node, "::after"), "content"));
  function metric(node, name) {
    return Reflect.apply(Object.getOwnPropertyDescriptor(HTMLElement.prototype, name).get, node, []);
  }
  function observedEndMargin(source, margins, plan, computed) {
    if (!Number.isInteger(margins.positive) || !Number.isInteger(margins.negative) || Math.max(margins.positive, -margins.negative) <= 3)
      return false;
    const offsetParent = metric(source, "offsetParent");
    if (!offsetParent)
      return false;
    const bottom = metric(source, "offsetTop") + metric(source, "offsetHeight");
    let adjoining = margins;
    const outerMargins = [];
    let current = source;
    for (; ; ) {
      const parent = nodeProperty(current, "parentElement");
      if (!parent || elementProperty(parent, "namespaceURI") !== "http://www.w3.org/1999/xhtml")
        return false;
      const own = computed(current);
      const ownMargin = number(own, "margin-bottom");
      const parentStyle = computed(parent);
      if (value(own, "position") !== "static" || !Number.isInteger(ownMargin) || !["block", "flow-root"].includes(value(parentStyle, "display")) || value(parentStyle, "writing-mode") !== "horizontal-tb" || ["column-count", "column-width"].some((name) => !["", "auto"].includes(value(parentStyle, name))))
        return false;
      if (ownMargin) {
        outerMargins.push(ownMargin);
        adjoining = includeMargin(adjoining, ownMargin);
      }
      for (let next = nodeProperty(current, "nextSibling"); next; next = nodeProperty(next, "nextSibling")) {
        const type = nodeProperty(next, "nodeType");
        if (type === Node.TEXT_NODE && textHasLine(next, parentStyle))
          return false;
        if (type !== Node.ELEMENT_NODE)
          continue;
        const following = next;
        const followingStyle = computed(following);
        const position = value(followingStyle, "position");
        const display = value(followingStyle, "display");
        if (display === "none" || ["absolute", "fixed"].includes(position))
          continue;
        if (display !== "block" || position !== "static" || value(followingStyle, "writing-mode") !== "horizontal-tb" || value(followingStyle, "float") !== "none" || value(followingStyle, "clear") !== "none" || elementProperty(following, "namespaceURI") !== "http://www.w3.org/1999/xhtml" || elementProperty(following, "firstElementChild") || !["none", "normal"].includes(value(computed(following, "::before"), "content")) || metric(following, "offsetHeight") === 0)
          return false;
        const followingMargin = number(followingStyle, "margin-top");
        if (!Number.isInteger(followingMargin))
          return false;
        const collapsed = includeMargin(adjoining, followingMargin);
        const gap = collapsed.positive + collapsed.negative;
        const measuredGap = metric(following, "offsetTop") - bottom;
        if (metric(following, "offsetParent") !== offsetParent || Math.abs(measuredGap - gap) > 1)
          return false;
        outerMargins.push(followingMargin);
        let outside = noMargins;
        for (let i = outerMargins.length - 1; i >= 0; i -= 1) {
          outside = includeMargin(outside, outerMargins[i]);
          if (Math.abs(gap - (outside.positive + outside.negative)) <= 3)
            return false;
        }
        return true;
      }
      if (plan.roots.has(parent) || value(parentStyle, "display") !== "block" || value(parentStyle, "clear") !== "none" || value(parentStyle, "float") !== "none" || value(parentStyle, "contain") !== "none" || value(parentStyle, "overflow-x") !== "visible" || value(parentStyle, "overflow-y") !== "visible" || ["border-bottom-width", "padding-bottom", "min-height"].some((name) => number(parentStyle, name) !== 0) || afterBox(parent, computed) || metric(parent, "offsetParent") !== offsetParent || metric(parent, "offsetTop") + metric(parent, "offsetHeight") !== bottom)
        return false;
      current = parent;
    }
  }
  function hasFollowingInlineBox(source, computed) {
    const parent = nodeProperty(source, "parentElement");
    if (!parent)
      return false;
    const style = computed(parent);
    if (!["block", "flow-root"].includes(value(style, "display")))
      return false;
    for (let next = nodeProperty(source, "nextSibling"); next; next = nodeProperty(next, "nextSibling")) {
      const type = nodeProperty(next, "nodeType");
      if (type === Node.TEXT_NODE && textHasLine(next, style))
        return true;
      if (type !== Node.ELEMENT_NODE)
        continue;
      const following = computed(next);
      const display = value(following, "display");
      if (display === "none" || ["absolute", "fixed"].includes(value(following, "position")))
        continue;
      return /^inline(?:$|[- ])/.test(display);
    }
    return false;
  }
  function readAutoFromPseudo(source, computed) {
    try {
      const owner = nodeProperty(source, "ownerDocument");
      const view = readDOMProperty(owner, "defaultView");
      if (!view)
        return false;
      const sheets = readDOMProperty(owner, "adoptedStyleSheets");
      const Sheet = readDOMProperty(view, "CSSStyleSheet");
      if (!sheets || !Sheet)
        return false;
      const root = readDOMProperty(owner, "documentElement");
      const path3 = [];
      for (let node = source; node && node !== root; node = nodeProperty(node, "parentElement")) {
        if (!nodeProperty(node, "parentElement"))
          return false;
        let index2 = 1;
        for (let sibling = elementProperty(node, "previousElementSibling"); sibling; sibling = elementProperty(sibling, "previousElementSibling"))
          index2 += 1;
        path3.push(`:nth-child(${index2})`);
      }
      const selector3 = [":root", ...path3.reverse()].join(" > ");
      const sheet = new Sheet();
      const apply = (size) => readDOMMethod(sheet, "replaceSync")(`${selector3}::after{height:${size}!important;block-size:${size}!important}`);
      const testSize = (expected) => {
        const pseudo = computed(source, "::after");
        return ["none", "normal"].includes(value(pseudo, "content")) && sizes.every((name) => value(pseudo, name) === expected);
      };
      apply("91px");
      const index = readDOMProperty(sheets, "length");
      try {
        Reflect.apply(Array.prototype.push, sheets, [sheet]);
        if (!testSize("91px"))
          return false;
        apply("inherit");
        return testSize("auto");
      } finally {
        if (readDOMProperty(sheets, index) === sheet)
          Reflect.apply(Array.prototype.splice, sheets, [index, 1]);
      }
    } catch (_a) {
      return false;
    }
  }
  function canRestoreAuto(source, margins, plan, computed) {
    var _a;
    const map = (_a = Object.getOwnPropertyDescriptor(Element.prototype, "computedStyleMap")) === null || _a === void 0 ? void 0 : _a.value;
    if (!map)
      return observedEndMargin(source, margins, plan, computed) || hasFollowingInlineBox(source, computed) && readAutoFromPseudo(source, computed);
    try {
      const style = Reflect.apply(map, source, []);
      return sizes.every((name) => {
        const size = readDOMMethod(style, "get")(name);
        return size && readDOMMethod(size, "toString")() === "auto";
      });
    } catch (_b) {
      return false;
    }
  }
  function adjoiningChild(source, style, ends) {
    for (let child = nodeProperty(source, "lastChild"); child; child = nodeProperty(child, "previousSibling")) {
      const type = nodeProperty(child, "nodeType");
      if (type === Node.TEXT_NODE && textHasLine(child, style))
        return;
      if (type === Node.ELEMENT_NODE) {
        const end = ends.get(child);
        if (end && end !== "boxless")
          return child;
        if (end !== "boxless")
          return;
      }
    }
  }
  function preserveNestedBlockSize(plan, source, copy, style) {
    if (elementProperty(source, "namespaceURI") !== "http://www.w3.org/1999/xhtml")
      return;
    const get2 = readDOMMethod(style, "getPropertyValue");
    const display = get2("display");
    const position = get2("position");
    if (display === "none" || ["absolute", "fixed"].includes(position)) {
      plan.ends.set(source, "boxless");
      return;
    }
    if (!["block", "flow-root"].includes(display) || get2("float") !== "none" || get2("writing-mode") !== "horizontal-tb" || get2("clear") !== "none")
      return;
    const ownMargin = parseFloat(get2("margin-bottom"));
    if (ownMargin)
      plan.ends.set(source, includeMargin(noMargins, ownMargin));
    if (display !== "block")
      return;
    const child = adjoiningChild(source, style, plan.ends);
    if (!child)
      return;
    const localName = elementProperty(source, "localName");
    if (elementProperty(source, "assignedSlot") || elementProperty(source, "shadowRoot") || localName.includes("-") || /^(html|body|fieldset|legend|button|details|summary|slot|iframe|marquee)$/.test(localName) || ["overflow-x", "overflow-y"].some((name) => get2(name) !== "visible") || ["padding-bottom", "border-bottom-width", "min-height"].some((name) => parseFloat(get2(name)) !== 0) || get2("contain") !== "none" || !["", "normal"].includes(get2("container-type")) || !["", "visible"].includes(get2("content-visibility")) || !["", "normal"].includes(get2("align-content")) || ["column-count", "column-width"].some((name) => !["", "auto"].includes(get2(name))) || !["", "none"].includes(get2("column-span")) || !(parseFloat(get2("height")) > 0))
      return;
    const rects = Reflect.apply(Element.prototype.getClientRects, source, []);
    const childRects = Reflect.apply(Element.prototype.getClientRects, child, []);
    if (readDOMProperty(rects, "length") !== 1 || readDOMProperty(childRects, "length") !== 1 || readDOMProperty(readDOMProperty(rects, 0), "bottom") !== readDOMProperty(readDOMProperty(childRects, 0), "bottom"))
      return;
    const doc = nodeProperty(source, "ownerDocument");
    const view = readDOMProperty(doc, "defaultView") || window;
    const computed = readDOMMethod(view, "getComputedStyle");
    let parent = getStyleParent(source);
    while (parent) {
      const parentDisplay = value(computed(parent), "display");
      if (/^(inline-)?(flex|grid)$/.test(parentDisplay))
        return;
      if (parentDisplay !== "contents")
        break;
      parent = getStyleParent(parent);
    }
    const margins = plan.ends.get(child);
    if (!margins || margins === "boxless" || afterBox(source, computed) || !canRestoreAuto(source, margins, plan, computed))
      return;
    const target = elementStyle(copy);
    sizes.forEach((name) => {
      readDOMMethod(target, "setProperty")(name, "auto", readDOMMethod(target, "getPropertyPriority")(name));
    });
    plan.ends.set(source, ownMargin ? includeMargin(margins, ownMargin) : margins);
  }

  // node_modules/html-to-image/es/root-fixed-origin.js
  var html2 = "http://www.w3.org/1999/xhtml";
  var geometry2 = ["left", "top", "width", "height"];
  var layoutUnitsPerPixel = 64;
  function allowsExternalFixedOffsets(options) {
    var _a;
    return !(((_a = options.plugins) === null || _a === void 0 ? void 0 : _a.some(({ transformClone }) => transformClone)) || Object.keys(options.style || {}).length || options.width != null || options.height != null);
  }
  function fixedOriginBox(node) {
    const boxes = Reflect.apply(Element.prototype.getClientRects, node, []);
    if (readDOMProperty(boxes, "length") === 1)
      return readDOMProperty(boxes, 0);
  }
  function fixedOriginBoxKey(box) {
    return geometry2.map((key) => readDOMProperty(box, key)).join(",");
  }
  function elementPath(root, target) {
    const path3 = [];
    let node = target;
    while (node && node !== root) {
      const parent = nodeProperty(node, "parentElement");
      if (!parent)
        return "";
      const children = elementProperty(parent, "children");
      let index = -1;
      for (let i = 0; i < readDOMProperty(children, "length"); i += 1)
        if (readDOMProperty(children, i) === node) {
          index = i;
          break;
        }
      if (index < 0)
        return "";
      path3.unshift(index);
      node = parent;
    }
    return node === root ? path3.join(".") : "";
  }
  function fixedLayoutKey(style) {
    const order = [];
    const item = readDOMMethod(style, "item");
    const value2 = readDOMMethod(style, "getPropertyValue");
    const priority = readDOMMethod(style, "getPropertyPriority");
    const length = readDOMProperty(style, "length");
    for (let i = 0; i < length; i += 1) {
      const name = item(i);
      if (name === "color" || name === "background-color")
        continue;
      order.push(name, value2(name), priority(name));
    }
    return JSON.stringify(order);
  }
  function rememberFixedHookBaseline(plan, source, copy) {
    if (elementProperty(copy, "namespaceURI") !== html2 || elementProperty(source, "namespaceURI") !== html2)
      return;
    const style = elementStyle(copy);
    if (readDOMMethod(style, "getPropertyValue")("position") !== "fixed")
      return;
    const box = fixedOriginBox(source);
    if (box)
      plan.baseline.set(copy, {
        layout: fixedLayoutKey(style),
        box: fixedOriginBoxKey(box)
      });
  }
  function translationOnGrid(style, allowTransform, unitsPerPixel = 1, allowFractional = false) {
    const value2 = readDOMMethod(style, "getPropertyValue");
    if (["translate", "rotate", "scale", "perspective", "offset-path"].some((name) => !["", "none"].includes(value2(name))) || !["", "normal", "1"].includes(value2("zoom")))
      return;
    const transform = value2("transform");
    if (transform === "none")
      return [0, 0];
    if (!allowTransform)
      return;
    const match = /^matrix\(1, 0, 0, 1, (-?\d+(?:\.\d+)?), (-?\d+(?:\.\d+)?)\)$/.exec(transform);
    if (!match)
      return;
    const translation = [Number(match[1]), Number(match[2])];
    if (allowFractional ? translation.every((axis) => Number.isInteger(axis * unitsPerPixel)) : translation.every(Number.isInteger))
      return translation;
  }
  function matchesFractionalTranslation(source, copy, [x, y]) {
    var _a, _b;
    const computedMap = (_a = Object.getOwnPropertyDescriptor(Element.prototype, "computedStyleMap")) === null || _a === void 0 ? void 0 : _a.value;
    const inlineMap = (_b = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "attributeStyleMap")) === null || _b === void 0 ? void 0 : _b.get;
    if (!computedMap || !inlineMap || typeof CSSTransformValue !== "function")
      return false;
    try {
      const sourceStyle = Reflect.apply(computedMap, source, []);
      const cloneStyle = Reflect.apply(inlineMap, copy, []);
      const toMatrix = readDOMProperty(CSSTransformValue.prototype, "toMatrix");
      return [sourceStyle, cloneStyle].every((style) => {
        const transform = readDOMMethod(style, "get")("transform");
        const matrix = Reflect.apply(toMatrix, transform, []);
        return readDOMProperty(matrix, "is2D") && readDOMProperty(matrix, "a") === 1 && readDOMProperty(matrix, "b") === 0 && readDOMProperty(matrix, "c") === 0 && readDOMProperty(matrix, "d") === 1 && readDOMProperty(matrix, "e") === x && readDOMProperty(matrix, "f") === y;
      });
    } catch (_c) {
      return false;
    }
  }
  function pixelAligned(box) {
    return geometry2.every((key) => Number.isInteger(readDOMProperty(box, key)));
  }
  function keepsLocalFixedAnchor(source, copy) {
    const original = readDOMMethod(source, "getPropertyValue");
    const value2 = readDOMMethod(copy, "getPropertyValue");
    const transform = value2("transform");
    return original("position") === "absolute" && value2("position") === "absolute" && value2("overflow-x") === "visible" && value2("overflow-y") === "visible" && transform !== "none" && original("transform") === transform && translationOnGrid(copy, true) && geometry2.every((name) => {
      const length = value2(name);
      return /^-?\d+px$/.test(length) && length === original(name);
    });
  }
  function externalFixedOffsets(root, clone, children, rootBox, options, baseline, fractional) {
    var _a;
    if (!pixelAligned(rootBox))
      return;
    if ((options.onClone || options.onCloneNode) && !baseline || !allowsExternalFixedOffsets(options) || readDOMProperty(root, "scrollLeft") || readDOMProperty(root, "scrollTop"))
      return;
    if (baseline && baseline.size !== children.length)
      return;
    const task = getTask(options);
    const offsetParent = (_a = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "offsetParent")) === null || _a === void 0 ? void 0 : _a.get;
    if (!task || !offsetParent)
      return;
    const owner = nodeProperty(root, "ownerDocument");
    const view = readDOMProperty(owner, "defaultView");
    if (!view)
      return;
    const computed = readDOMMethod(view, "getComputedStyle");
    const outside = /* @__PURE__ */ new Set();
    for (let node = root; node; node = nodeProperty(node, "parentElement")) {
      if (elementProperty(node, "namespaceURI") !== html2 || elementProperty(node, "assignedSlot") || !translationOnGrid(computed(node), node !== root))
        return;
      if (node !== root)
        outside.add(node);
    }
    if (!outside.has(readDOMProperty(owner, "documentElement")))
      return;
    const offsets = [];
    const animations2 = Element.prototype.getAnimations;
    for (let i = 0; i < children.length; i += 1) {
      const child = children[i];
      const source = task.getCloneSource(child);
      if (!source || elementProperty(source, "namespaceURI") !== html2 || elementProperty(source, "assignedSlot"))
        return;
      const sourceParent = nodeProperty(source, "parentElement");
      const copyParent = nodeProperty(child, "parentElement");
      const anchor = Reflect.apply(offsetParent, source, []);
      if (anchor && !outside.has(anchor)) {
        if (baseline || options.filter || anchor !== sourceParent || !copyParent || nodeProperty(anchor, "parentElement") !== root || nodeProperty(copyParent, "parentElement") !== clone || task.getCloneSource(copyParent) !== anchor || elementProperty(anchor, "namespaceURI") !== html2 || elementProperty(anchor, "assignedSlot") || !keepsLocalFixedAnchor(computed(anchor), elementStyle(copyParent)) || animations2 && [anchor, source].some((node) => Reflect.apply(animations2, node, []).length))
          return;
        continue;
      }
      if (copyParent !== clone || sourceParent !== root)
        return;
      const style = elementStyle(child);
      const value2 = readDOMMethod(style, "getPropertyValue");
      const original = baseline === null || baseline === void 0 ? void 0 : baseline.get(child);
      if (baseline && (!original || value2("position") !== "fixed" || readDOMMethod(computed(source), "getPropertyValue")("position") !== "fixed" || original.layout !== fixedLayoutKey(style)))
        return;
      const translation = translationOnGrid(style, true, layoutUnitsPerPixel, !!fractional);
      const transform = value2("transform");
      if (!translation || transform !== "none" && readDOMMethod(computed(source), "getPropertyValue")("transform") !== transform || !/^\d+(?:\.\d+)?px$/.test(value2("width")) || !/^\d+(?:\.\d+)?px$/.test(value2("height")) || animations2 && Reflect.apply(animations2, source, []).length)
        return;
      const box = fixedOriginBox(source);
      if (!box || !pixelAligned(box) || !readDOMProperty(box, "width") || !readDOMProperty(box, "height") || original && original.box !== fixedOriginBoxKey(box))
        return;
      const [translateX, translateY] = translation;
      const left = readDOMProperty(box, "left") - translateX - readDOMProperty(rootBox, "left") - parseFloat(value2("margin-left"));
      const top = readDOMProperty(box, "top") - translateY - readDOMProperty(rootBox, "top") - parseFloat(value2("margin-top"));
      if (!Number.isFinite(left) || !Number.isFinite(top) || translation.some((axis) => !Number.isInteger(axis)) && (![left, top].every((axis) => Number.isInteger(axis * layoutUnitsPerPixel)) || !matchesFractionalTranslation(source, child, translation)))
        return;
      offsets.push({ style, left, top });
      if (translation.some((axis) => !Number.isInteger(axis)) && fractional) {
        const path3 = elementPath(clone, child);
        if (!path3)
          return;
        fractional.set(path3, {
          x: translateX,
          y: translateY,
          width: readDOMProperty(box, "width"),
          height: readDOMProperty(box, "height")
        });
      }
    }
    return offsets;
  }

  // node_modules/html-to-image/es/root-layer-context.js
  function layerHeader(text, delimiter) {
    for (let i = 0; i < text.length; i += 1) {
      if (text[i] === "\\") {
        i += 1;
        continue;
      }
      if (text[i] === delimiter)
        return text.slice(0, i).trim();
    }
  }
  function getRootLayerContext(root) {
    var _a;
    try {
      const owner = nodeProperty(root, "ownerDocument");
      if (!owner || nodeRoot(root) !== owner)
        return;
      const stack = /* @__PURE__ */ new Set();
      const empty = () => ({ text: "", present: false, anonymous: false });
      const append = (target, value2) => {
        target.text += value2.text;
        target.present || (target.present = value2.present);
        target.anonymous || (target.anonymous = value2.anonymous);
      };
      const rules = (list) => {
        const result2 = empty();
        for (let i = 0; i < readDOMProperty(list, "length"); i += 1) {
          const rule = readDOMProperty(list, i);
          const cssText = readDOMProperty(rule, "cssText");
          const children = readDOMProperty(rule, "cssRules");
          if (/^@layer(?:\s|\{)/i.test(cssText)) {
            if (children) {
              const header = layerHeader(cssText, "{");
              const nested = rules(children);
              if (!header || !nested)
                return;
              append(result2, {
                text: `${header}{${nested.text}}`,
                present: true,
                anonymous: header.slice("@layer".length).trim() === "" || nested.anonymous
              });
            } else {
              const header = layerHeader(cssText, ";");
              if (!header || !header.slice("@layer".length).trim())
                return;
              append(result2, {
                text: header + ";",
                present: true,
                anonymous: false
              });
            }
            continue;
          }
          if (readDOMProperty(rule, "type") === CSSRule.IMPORT_RULE) {
            const imported = rule;
            const layerName2 = readDOMProperty(imported, "layerName");
            if (layerName2 !== null)
              return;
            const child = readDOMProperty(imported, "styleSheet");
            if (!child)
              return;
            const nested = sheet(child);
            if (!nested)
              return;
            if (nested.present && readDOMProperty(imported, "supportsText") !== null)
              return;
            append(result2, nested);
            continue;
          }
          if (children) {
            const nested = rules(children);
            if (!nested || nested.present)
              return;
          }
        }
        return result2;
      };
      const sheet = (value2) => {
        if (readDOMProperty(value2, "disabled"))
          return empty();
        if (stack.has(value2))
          return;
        stack.add(value2);
        try {
          const result2 = rules(readDOMProperty(value2, "cssRules"));
          if (!result2)
            return;
          const media = readDOMProperty(readDOMProperty(value2, "media"), "mediaText").trim().toLowerCase();
          if (result2.present && media && media !== "all")
            return;
          return result2;
        } finally {
          stack.delete(value2);
        }
      };
      const declared = readDOMProperty(owner, "styleSheets");
      const adopted = readDOMProperty(owner, "adoptedStyleSheets") || [];
      const sheets = [];
      for (let i = 0; i < readDOMProperty(declared, "length"); i += 1)
        sheets.push(readDOMProperty(declared, i));
      for (let i = 0; i < readDOMProperty(adopted, "length"); i += 1)
        sheets.push(readDOMProperty(adopted, i));
      const result = empty();
      let external = false;
      for (let i = 0; i < sheets.length; i += 1) {
        const value2 = sheets[i];
        const context = sheet(value2);
        if (!context)
          return;
        const node = readDOMProperty(value2, "ownerNode");
        const contains2 = (_a = Object.getOwnPropertyDescriptor(Node.prototype, "contains")) === null || _a === void 0 ? void 0 : _a.value;
        if (typeof contains2 !== "function")
          return;
        if (context.present && (!node || !Reflect.apply(contains2, root, [node])))
          external = true;
        append(result, context);
      }
      if (!external)
        return "";
      if (result.anonymous)
        return;
      return result.text;
    } catch (_b) {
      return;
    }
  }

  // node_modules/html-to-image/es/css-nesting.js
  function resolveNestedSelector(selector3, parent) {
    const scope = `:is(${parent})`;
    const selectors = [];
    let branch = "";
    let nested = false;
    let token = false;
    let quote = "";
    let brackets = 0;
    let parentheses = 0;
    const finish = () => {
      selectors.push(nested || !token ? branch : `${scope} ${branch}`);
      branch = "";
      nested = false;
      token = false;
    };
    for (let offset = 0; offset < selector3.length; offset += 1) {
      const char = selector3[offset];
      if (char === "\\") {
        branch += char;
        if (offset + 1 < selector3.length)
          branch += selector3[++offset];
        token = true;
        continue;
      }
      if (quote) {
        branch += char;
        if (char === quote)
          quote = "";
        continue;
      }
      if (char === "/" && selector3[offset + 1] === "*") {
        const end = selector3.indexOf("*/", offset + 2);
        const next = end < 0 ? selector3.length : end + 2;
        branch += selector3.slice(offset, next);
        offset = next - 1;
        continue;
      }
      if (char === '"' || char === "'")
        quote = char;
      if (char === "[")
        brackets += 1;
      else if (char === "]")
        brackets -= 1;
      else if (!brackets && char === "(")
        parentheses += 1;
      else if (!brackets && char === ")")
        parentheses -= 1;
      if (!brackets && !parentheses && char === ",") {
        finish();
      } else if (!brackets && char === "&") {
        branch += scope;
        nested = true;
        token = true;
      } else {
        branch += char;
        if (!/[ \t\r\n\f]/.test(char))
          token = true;
      }
    }
    finish();
    return selectors.join(",");
  }

  // node_modules/html-to-image/es/root-margin-cascade.js
  var physical = [
    "margin-top",
    "margin-right",
    "margin-bottom",
    "margin-left"
  ];
  function boundaries2(text, from, to, wanted) {
    const found = [];
    let quote = "", comment = false, round = 0, square = 0;
    for (let i = from; i < to; i += 1) {
      const c = text[i], next = text[i + 1];
      if (comment) {
        if (c === "*" && next === "/") {
          comment = false;
          i += 1;
        }
        continue;
      }
      if (c === "\\") {
        i += 1;
        continue;
      }
      if (quote) {
        if (c === quote)
          quote = "";
        continue;
      }
      if (c === "/" && next === "*") {
        comment = true;
        i += 1;
        continue;
      }
      if (c === '"' || c === "'") {
        quote = c;
        continue;
      }
      if (c === "(")
        round += 1;
      if (c === ")")
        round -= 1;
      if (c === "[")
        square += 1;
      if (c === "]")
        square -= 1;
      if (!round && !square && wanted.includes(c))
        found.push(i);
    }
    return quote || comment || round || square ? void 0 : found;
  }
  var trivia = (value2) => value2.replace(/\/\*[\s\S]*?\*\//g, "").trim();
  var rootCascadeKey = (selector3, property3, values2, priority) => [selector3, property3, ...values2, priority].join("\0");
  var keyFor = (selector3, declaration) => rootCascadeKey(selector3, declaration.property, declaration.values.map(({ value: value2 }) => value2), declaration.priority);
  var scalar = (value2) => {
    const match = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(px)?$/i.exec(value2);
    const number2 = match ? Number(match[1]) : NaN;
    return match && Number.isFinite(number2) && (match[2] || number2 === 0) ? `${number2}px` : void 0;
  };
  var method = (prototype, name, receiver, args) => {
    var _a;
    const call = (_a = Object.getOwnPropertyDescriptor(prototype, name)) === null || _a === void 0 ? void 0 : _a.value;
    return typeof call === "function" ? Reflect.apply(call, receiver, args) : void 0;
  };
  var matches = (node, selector3) => Boolean(method(Element.prototype, "matches", node, [selector3]));
  var contains = (root, node) => Boolean(method(Node.prototype, "contains", root, [node]));
  function parse2(text) {
    try {
      return parseRules(text);
    } catch (_a) {
      return;
    }
  }
  function readRootStyleRules(text, read) {
    const xml = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg"/>', "image/svg+xml");
    const style = readDOMMethod(xml, "createElementNS")("http://www.w3.org/2000/svg", "style");
    writeDOMProperty(style, "textContent", text);
    readDOMMethod(readDOMProperty(xml, "documentElement"), "appendChild")(style);
    try {
      const sheet = readDOMProperty(style, "sheet");
      if (sheet)
        return read(readDOMProperty(sheet, "cssRules"));
    } finally {
      readDOMMethod(style, "remove")();
    }
  }
  function parseRules(text) {
    return readRootStyleRules(text, (nativeRules) => {
      const result = [];
      let layered = false, nested = false;
      const visit = (nativeRules2, from, to, parent) => {
        const marks = boundaries2(text, from, to, "{};");
        if (!marks)
          return false;
        let previous = from, index = 0, n = 0;
        while (n < marks.length) {
          const open = marks[n];
          const parsed = readDOMProperty(nativeRules2, index++);
          if (!parsed)
            return false;
          const selector3 = text.slice(previous, open).trim();
          const header = trivia(selector3);
          if (text[open] === ";") {
            if (!/^@layer\s/i.test(header) || !/^@layer\s/i.test(readDOMProperty(parsed, "cssText")) || readDOMProperty(parsed, "cssRules"))
              return false;
            layered = true;
            previous = open + 1;
            n += 1;
            continue;
          }
          if (text[open] !== "{")
            return false;
          let depth = 1, end = n + 1;
          while (end < marks.length && depth) {
            if (text[marks[end]] === "{")
              depth += 1;
            if (text[marks[end]] === "}")
              depth -= 1;
            if (depth)
              end += 1;
          }
          if (depth)
            return false;
          const close = marks[end];
          if (/^@layer(?:\s|$)/i.test(header)) {
            if (parent)
              return false;
            const children = readDOMProperty(parsed, "cssRules");
            if (!children || !visit(children, open + 1, close))
              return false;
            layered = true;
          } else {
            if (!header || header.startsWith("@") || !parent && selector3.includes("/*") || readDOMProperty(parsed, "type") !== 1)
              return false;
            const authored = readDOMProperty(parsed, "selectorText");
            const canonical = parent ? resolveNestedSelector(authored, parent) : authored;
            if (/\[\s*(?:[^\]"']*\|)?style(?:\s|[~|^$*]?=|\])/i.test(canonical))
              return false;
            const css = readDOMProperty(parsed, "style");
            const children = readDOMProperty(parsed, "cssRules");
            const hasChildren = children && readDOMProperty(children, "length") > 0;
            const unsafeSelector = /:((?!first-of-type\b)[\w-])/.test(authored) || /(^|[\s>+~])([A-Z][\w-]*)/.test(authored) || /\[\s*[A-Z]/.test(authored);
            if (marks.slice(n + 1, end).some((at2) => text[at2] === "{" || text[at2] === "}")) {
              const relations = boundaries2(authored, 0, authored.length, ",>+~ \n	\r\f");
              if (!hasChildren || readDOMProperty(css, "length") || unsafeSelector || !relations || relations.length || !visit(children, open + 1, close, canonical))
                return false;
              nested = true;
              previous = close + 1;
              n = end + 1;
              continue;
            }
            if (hasChildren)
              return false;
            if (readDOMMethod(css, "getPropertyValue")("all"))
              return false;
            if ([
              "margin-block-start",
              "margin-block-end",
              "margin-inline-start",
              "margin-inline-end"
            ].some((p) => readDOMMethod(css, "getPropertyValue")(p)))
              return false;
            const semis = boundaries2(text, open + 1, close, ";");
            if (!semis)
              return false;
            const declarations = [], covered = /* @__PURE__ */ new Set();
            let start = open + 1;
            let expandedShorthand = false;
            let escapedProperty = false;
            {
              const items0 = [...semis, close];
              for (let index0 = 0; index0 < items0.length; index0++) {
                const end2 = items0[index0];
                const colons = boundaries2(text, start, end2, ":");
                if (!colons)
                  return false;
                if (colons.length) {
                  const colon = colons[0], property3 = trivia(text.slice(start, colon)).toLowerCase();
                  escapedProperty || (escapedProperty = property3.includes("\\"));
                  if (property3 === "margin" || physical.includes(property3)) {
                    if (text.slice(start, end2).includes("/*"))
                      return false;
                    const raw = trivia(text.slice(colon + 1, end2));
                    const priority = /!\s*important\s*$/i.test(raw) ? "important" : "";
                    const authored2 = raw.replace(/!\s*important\s*$/i, "").trim();
                    const uniform = scalar(authored2);
                    const properties2 = property3 === "margin" ? physical : [property3];
                    if (!uniform) {
                      const components = authored2.split(/\s+/);
                      if (property3 !== "margin" || components.length > physical.length || !components.every(scalar))
                        return false;
                      expandedShorthand = true;
                    }
                    const values2 = [];
                    for (let index2 = 0; index2 < properties2.length; index2 += 1) {
                      const side = properties2[index2];
                      if (covered.has(side))
                        return false;
                      const value2 = uniform || scalar(readDOMMethod(css, "getPropertyValue")(side));
                      if (!value2 || !uniform && readDOMMethod(css, "getPropertyPriority")(side) !== priority)
                        return false;
                      covered.add(side);
                      values2.push({ property: side, value: value2 });
                    }
                    declarations.push({
                      start,
                      end: end2 < close ? end2 + 1 : end2,
                      property: property3,
                      priority,
                      values: values2
                    });
                  }
                }
                start = end2 + 1;
              }
            }
            if (expandedShorthand && escapedProperty)
              return false;
            if (physical.some((p) => Boolean(readDOMMethod(css, "getPropertyValue")(p)) !== covered.has(p)))
              return false;
            if (declarations.length && unsafeSelector)
              return false;
            result.push({
              start: previous,
              end: close + 1,
              selector: parent ? canonical : selector3,
              canonical,
              restoreSelector: parent ? selector3 : void 0,
              declarations
            });
          }
          previous = close + 1;
          n = end + 1;
        }
        return index === readDOMProperty(nativeRules2, "length") && !trivia(text.slice(previous, to));
      };
      return visit(nativeRules, 0, text.length) && !(nested && layered) ? { rules: result, layered, nested } : void 0;
    });
  }
  function prepareMarginCascade(root, inputs) {
    if (["canvas", "video", "iframe"].includes(elementProperty(root, "localName")))
      return;
    const sourceRoot = nodeRoot(root);
    const owner = nodeProperty(root, "ownerDocument");
    if (!sourceRoot || nodeProperty(sourceRoot, "nodeType") !== Node.DOCUMENT_NODE || readDOMProperty(owner, "compatMode") !== "CSS1Compat")
      return;
    const styles = method(Element.prototype, "querySelectorAll", root, [
      "style,link"
    ]);
    let hasImportant = false;
    try {
      for (let index = 0; index < readDOMProperty(styles, "length"); index += 1) {
        const sourceStyle = readDOMProperty(styles, index);
        if (elementProperty(sourceStyle, "localName") !== "style")
          return;
        const type = readDOMMethod(sourceStyle, "getAttribute")("type");
        const media = readDOMMethod(sourceStyle, "getAttribute")("media");
        if (type && type.toLowerCase() !== "text/css" || media && media.toLowerCase() !== "all")
          return;
        const sheet = readDOMProperty(sourceStyle, "sheet");
        if (!sheet || readDOMProperty(sheet, "disabled"))
          return;
        const inspect = (rules) => {
          for (let index2 = 0; index2 < readDOMProperty(rules, "length"); index2 += 1) {
            const rule = readDOMProperty(rules, index2);
            if (readDOMProperty(rule, "type") === 1) {
              const declaration = readDOMProperty(rule, "style");
              if (physical.some((property3) => readDOMMethod(declaration, "getPropertyPriority")(property3) === "important"))
                hasImportant = true;
              const children = readDOMProperty(rule, "cssRules");
              if (children && readDOMProperty(children, "length")) {
                if (readDOMProperty(declaration, "length") || !inspect(children))
                  return false;
              }
            } else {
              if (!/^@layer(?:\s|\{)/i.test(readDOMProperty(rule, "cssText")))
                return false;
              const children = readDOMProperty(rule, "cssRules");
              if (children && !inspect(children))
                return false;
            }
          }
          return true;
        };
        if (!inspect(readDOMProperty(sheet, "cssRules")))
          return;
      }
    } catch (_a) {
      return;
    }
    if (!hasImportant)
      return;
    const sourceTargets = /* @__PURE__ */ new WeakMap(), sourceStyles = /* @__PURE__ */ new WeakMap();
    const all = [], seen = /* @__PURE__ */ new Set();
    const rootId = method(Element.prototype, "getAttribute", root, ["id"]);
    let anchor = rootId && /^[A-Za-z_][A-Za-z0-9_-]*$/.test(rootId) ? "#" + rootId : void 0;
    if (anchor) {
      const identified = method(Document.prototype, "querySelectorAll", owner, [
        anchor
      ]);
      if (readDOMProperty(identified, "length") !== 1)
        anchor = void 0;
    }
    let id = 0;
    const styleInputs = [];
    inputs.forEach((input, index) => sourceTargets.set(input.source, {
      key: index,
      properties: input.properties
    }));
    for (let s = 0; s < readDOMProperty(styles, "length"); s += 1) {
      const style = readDOMProperty(styles, s);
      if (elementProperty(style, "localName") !== "style")
        return;
      const type = readDOMMethod(style, "getAttribute")("type");
      const media = readDOMMethod(style, "getAttribute")("media");
      if (type && type.toLowerCase() !== "text/css" || media && media.toLowerCase() !== "all")
        return;
      const text = nodeProperty(style, "textContent") || "", parsed = parse2(text);
      if (!parsed)
        return;
      const rules = parsed.rules;
      const margins = [];
      {
        const items1 = rules;
        for (let index1 = 0; index1 < items1.length; index1++) {
          const rule = items1[index1];
          const items2 = rule.declarations;
          for (let index2 = 0; index2 < items2.length; index2++) {
            const declaration = items2[index2];
            const key = keyFor(rule.canonical, declaration);
            if (seen.has(`${s}\0${key}`))
              return;
            seen.add(`${s}\0${key}`);
            const branchesAt = boundaries2(rule.selector, 0, rule.selector.length, ",");
            if (!branchesAt)
              return;
            const branches2 = [];
            let start = 0;
            {
              const items3 = [...branchesAt, rule.selector.length];
              for (let index3 = 0; index3 < items3.length; index3++) {
                const end = items3[index3];
                branches2.push(rule.selector.slice(start, end).trim());
                start = end + 1;
              }
            }
            for (let branchIndex = 0; branchIndex < branches2.length; branchIndex += 1) {
              const branch = branches2[branchIndex];
              const relations = boundaries2(branch, 0, branch.length, ">+~ \n	\r\f");
              if (!relations)
                return;
              if (relations.length) {
                const branchAnchor = anchor && rule.restoreSelector ? `:is(${anchor})` : anchor;
                if (!branchAnchor || !branch.startsWith(branchAnchor))
                  return;
                const rest = branch.slice(relations[0]).trimStart();
                if (rest.startsWith("+") || rest.startsWith("~"))
                  return;
                const afterId = branch[branchAnchor.length];
                if (afterId && /[A-Za-z0-9_-]/.test(afterId))
                  return;
              } else if (branch.includes(":first-of-type"))
                return;
            }
            const matched = branches2.map((branch) => inputs.map((input, index) => matches(input.source, branch) ? index : -1).filter((index) => index >= 0));
            const item = {
              id: ++id,
              key,
              selector: rule.selector,
              branches: branches2,
              priority: declaration.priority,
              properties: declaration.values.map(({ property: property3 }) => property3),
              matches: matched
            };
            margins.push(item);
            all.push(item);
          }
        }
      }
      const dto = {
        text,
        margins,
        rules,
        layered: parsed.layered,
        nested: parsed.nested
      };
      sourceStyles.set(style, dto);
      styleInputs.push(dto);
    }
    if (!all.some((item) => item.priority === "important"))
      return;
    const layerContext = getRootLayerContext(root);
    if (styleInputs.some((input) => input.nested) && (styleInputs.some((input) => input.layered) || layerContext !== ""))
      return;
    if (layerContext === void 0 && styleInputs.some((input) => input.layered))
      return;
    return {
      sourceTargets,
      sourceStyles,
      targets: [],
      styles: [],
      margins: all,
      inputs: styleInputs,
      layerContext,
      nonce: Math.random().toString(36).slice(2),
      disposed: false
    };
  }
  function bindMarginStyle(plan, source, clone) {
    const dto = plan === null || plan === void 0 ? void 0 : plan.sourceStyles.get(source);
    if (plan && !plan.disposed && dto)
      plan.styles.push({ clone, dto });
  }
  function bindMarginTarget(plan, source, clone, properties2) {
    const dto = plan === null || plan === void 0 ? void 0 : plan.sourceTargets.get(source);
    if (!plan || plan.disposed || !dto)
      return false;
    const known = plan.targets.find((target) => target.clone === clone);
    if (known)
      properties2.forEach((p) => {
        if (!known.properties.includes(p))
          known.properties.push(p);
      });
    else
      plan.targets.push({ key: dto.key, clone, properties: [...properties2] });
    return true;
  }
  function path2(root, target) {
    const parts2 = [];
    let node = target;
    while (node !== root) {
      const parent = nodeProperty(node, "parentElement");
      if (!parent)
        return;
      const children = elementProperty(parent, "children");
      let index = -1;
      for (let i = 0; i < readDOMProperty(children, "length"); i += 1)
        if (readDOMProperty(children, i) === node)
          index = i + 1;
      if (index < 0)
        return;
      parts2.unshift(index);
      node = parent;
    }
    return "*|*:root > *|foreignObject > *|*:nth-child(1)" + parts2.map((index) => ` > *|*:nth-child(${index})`).join("");
  }
  var suffix = (selector3, paths) => {
    const commas = boundaries2(selector3, 0, selector3.length, ",");
    const result = [];
    let start = 0;
    {
      const items4 = [...commas, selector3.length];
      for (let index4 = 0; index4 < items4.length; index4++) {
        const end = items4[index4];
        result.push(`${selector3.slice(start, end).trim()}:not(:where(${paths.join(",")}))`);
        start = end + 1;
      }
    }
    return result.join(",");
  };
  var channel = (plan, target, property3, kind) => `--hti-${plan.nonce}-${target.key}-${property3}-${kind}`;
  function restoreInline(plan) {
    {
      const items5 = plan.targets;
      for (let index5 = 0; index5 < items5.length; index5++) {
        const target = items5[index5];
        const style = elementStyle(target.clone);
        {
          const items6 = target.properties;
          for (let index6 = 0; index6 < items6.length; index6++) {
            const property3 = items6[index6];
            const logical = property3 === "margin-top" ? "margin-block-start" : property3 === "margin-bottom" ? "margin-block-end" : property3 === "margin-left" ? "margin-inline-start" : "margin-inline-end";
            if (!readDOMMethod(style, "getPropertyValue")(property3) && !readDOMMethod(style, "getPropertyValue")(logical) && !readDOMMethod(style, "getPropertyValue")("margin"))
              readDOMMethod(style, "setProperty")(property3, "0px");
          }
        }
      }
    }
  }
  function finishMarginCascade(plan, root) {
    if (!plan || plan.disposed)
      return;
    try {
      if (nodeProperty(root, "isConnected")) {
        restoreInline(plan);
        return;
      }
      const targets = plan.targets.filter((target) => contains(root, target.clone));
      const styles = plan.styles.filter((style) => contains(root, style.clone));
      if (!targets.length || !styles.length) {
        restoreInline(plan);
        return;
      }
      const paths = /* @__PURE__ */ new Map();
      {
        const items7 = targets;
        for (let index7 = 0; index7 < items7.length; index7++) {
          const target = items7[index7];
          const value2 = path2(root, target.clone);
          if (!value2) {
            restoreInline(plan);
            return;
          }
          paths.set(target, value2);
        }
      }
      let layered = plan.inputs.some((input) => input.layered);
      let nested = plan.inputs.some((input) => input.nested);
      const output = [];
      {
        const items8 = styles;
        for (let index8 = 0; index8 < items8.length; index8++) {
          const bound = items8[index8];
          const text = nodeProperty(bound.clone, "textContent") || "", parsed = parse2(text);
          if (!parsed) {
            restoreInline(plan);
            return;
          }
          const rules = parsed.rules;
          layered || (layered = parsed.layered);
          nested || (nested = parsed.nested);
          const prior = new Map(bound.dto.margins.map((item) => [item.key, item]));
          const counts = /* @__PURE__ */ new Map();
          {
            const items9 = rules;
            for (let index9 = 0; index9 < items9.length; index9++) {
              const rule = items9[index9];
              const items10 = rule.declarations;
              for (let index10 = 0; index10 < items10.length; index10++) {
                const declaration = items10[index10];
                const key = keyFor(rule.canonical, declaration);
                counts.set(key, (counts.get(key) || 0) + 1);
              }
            }
          }
          if (Array.from(counts).some(([key, count]) => prior.has(key) && count !== 1)) {
            restoreInline(plan);
            return;
          }
          const edits = [];
          {
            const items11 = rules;
            for (let index11 = 0; index11 < items11.length; index11++) {
              const rule = items11[index11];
              const restores = [];
              {
                const items12 = rule.declarations;
                for (let index12 = 0; index12 < items12.length; index12++) {
                  const declaration = items12[index12];
                  const old = prior.get(keyFor(rule.canonical, declaration));
                  if (!old)
                    continue;
                  const declarations = [];
                  {
                    const items13 = declaration.values;
                    for (let index13 = 0; index13 < items13.length; index13++) {
                      const { property: property3, value: value2 } = items13[index13];
                      const affected = targets.filter((target) => target.properties.includes(property3));
                      if (!affected.length) {
                        declarations.push(`${property3}:${value2}${declaration.priority ? "!important" : ""};`);
                        continue;
                      }
                      {
                        const items14 = affected;
                        for (let index14 = 0; index14 < items14.length; index14++) {
                          const target = items14[index14];
                          const initial5 = channel(plan, target, property3, "initial"), active = channel(plan, target, property3, "active");
                          declarations.push(`${active}:calc(${value2} * min(1,max(calc(var(${initial5},0) - ${old.id}),calc(${old.id} - var(${initial5},0)))))${declaration.priority ? "!important" : ""};`);
                        }
                      }
                      restores.push(`${suffix(rule.restoreSelector || rule.selector, affected.map((target) => paths.get(target)))}{${property3}:${value2}${declaration.priority ? "!important" : ""}}`);
                    }
                  }
                  edits.push({
                    start: declaration.start,
                    end: declaration.end,
                    value: declarations.join("")
                  });
                }
              }
              if (restores.length)
                edits.push({
                  start: rule.end,
                  end: rule.end,
                  value: restores.join("")
                });
            }
          }
          edits.sort((a, b) => b.start - a.start);
          let next = text;
          {
            const items15 = edits;
            for (let index15 = 0; index15 < items15.length; index15++) {
              const edit = items15[index15];
              next = next.slice(0, edit.start) + edit.value + next.slice(edit.end);
            }
          }
          output.push({ style: bound.clone, text: next });
        }
      }
      if (layered && plan.layerContext === void 0 || nested && (layered || plan.layerContext !== "")) {
        restoreInline(plan);
        return;
      }
      const helpers = [], reset = [];
      {
        const items16 = targets;
        for (let index16 = 0; index16 < items16.length; index16++) {
          const target = items16[index16];
          const items17 = target.properties;
          for (let index17 = 0; index17 < items17.length; index17++) {
            const property3 = items17[index17];
            const initial5 = channel(plan, target, property3, "initial"), active = channel(plan, target, property3, "active"), targetPath2 = paths.get(target);
            reset.push(layered ? `:where(${targetPath2}){${property3}:var(${active},0px)}` : `:where(${targetPath2}){${initial5}:0;${active}:0px;${property3}:var(${active})}`);
            {
              const items18 = plan.margins;
              for (let index18 = 0; index18 < items18.length; index18++) {
                const old = items18[index18];
                if (old.properties.includes(property3)) {
                  old.branches.forEach((branch, index) => {
                    if (old.matches[index].includes(target.key))
                      helpers.push(`:is(${branch},:where(${targetPath2})){${initial5}:${old.id}${old.priority ? "!important" : ""}}`);
                  });
                }
              }
            }
          }
        }
      }
      if (layered) {
        const baseline = plan.inputs.map((input) => {
          let text = input.text;
          for (let index = input.rules.length - 1; index >= 0; index -= 1) {
            const rule = input.rules[index];
            const replacement = [];
            for (let declarationIndex = 0; declarationIndex < rule.declarations.length; declarationIndex += 1) {
              const declaration = rule.declarations[declarationIndex];
              const old = input.margins.find((item) => item.key === keyFor(rule.canonical, declaration));
              for (let targetIndex = 0; targetIndex < targets.length; targetIndex += 1) {
                const target = targets[targetIndex];
                for (let propertyIndex = 0; propertyIndex < target.properties.length; propertyIndex += 1) {
                  const property3 = target.properties[propertyIndex];
                  if (!old.properties.includes(property3))
                    continue;
                  old.branches.forEach((branch, branchIndex) => {
                    if (old.matches[branchIndex].includes(target.key))
                      replacement.push(`:is(${branch},:where(${paths.get(target)})){${channel(plan, target, property3, "initial")}:${old.id}${old.priority ? "!important" : ""}}`);
                  });
                }
              }
            }
            text = text.slice(0, rule.start) + replacement.join("") + text.slice(rule.end);
          }
          return text;
        }).join("");
        output[0].text = `@layer hti-${plan.nonce}-reset{${reset.join("")}}` + plan.layerContext + output[0].text + `@layer hti-${plan.nonce}-source{${plan.layerContext}${baseline}}`;
      } else
        output[0].text = reset.join("") + output[0].text + helpers.join("");
      {
        const items19 = output;
        for (let index19 = 0; index19 < items19.length; index19++) {
          const item = items19[index19];
          writeDOMProperty(item.style, "textContent", item.text);
        }
      }
    } finally {
      plan.disposed = true;
      plan.targets.length = 0;
      plan.styles.length = 0;
    }
  }
  function disposeMarginCascade(plan) {
    if (plan) {
      plan.disposed = true;
      plan.targets.length = 0;
      plan.styles.length = 0;
    }
  }

  // node_modules/html-to-image/es/root-inset-cascade.js
  var sides = ["left", "right", "top", "bottom"];
  var logicalSides = [
    "inset-block-start",
    "inset-block-end",
    "inset-inline-start",
    "inset-inline-end"
  ];
  var mixedSides = [...sides, ...logicalSides];
  var flowProperties = [
    "writing-mode",
    "direction",
    "text-orientation",
    "-webkit-writing-mode",
    "-webkit-text-orientation"
  ];
  var insetShorthands = ["inset", "inset-inline", "inset-block", "all"];
  var aliases = [...logicalSides, "inset-block", "inset-inline", "all"];
  var allInsets = [...sides, "inset", ...aliases];
  var copiedInset = /^(?:left|right|top|bottom|inset(?:-(?:block|inline)(?:-(?:start|end))?)?)$/;
  var styleAttribute = /\[\s*(?:[^\]"']*\|)?style(?:\s|[~|^$*]?=|\])/i;
  var simpleSelector = /^(?:[a-z][a-z0-9-]*|\*)?(?:[.#][A-Za-z_-][\w-]*)*$/;
  var layerRule = /^@layer(?:\s|\{)/i;
  var layerName = /^-?[a-z_][\w-]*$/i;
  var fixedInset = /^-?\d+(?:\.\d+)?px$/;
  function matches2(node, selector3) {
    return Reflect.apply(Element.prototype.matches, node, [selector3]);
  }
  function styleNodes(root) {
    return copyDOMCollection(Reflect.apply(Element.prototype.querySelectorAll, root, [
      'style,link[rel~="stylesheet" i]'
    ]));
  }
  function readDeclaration(owner, style, side, selector3, weight, layer) {
    var _a;
    const value2 = readDOMMethod(style, "getPropertyValue")(side);
    if (!value2)
      return;
    const priority = readDOMMethod(style, "getPropertyPriority")(side);
    const [inline2, ...specificity] = weight;
    const order = (_a = layer === null || layer === void 0 ? void 0 : layer.order) !== null && _a !== void 0 ? _a : Number.MAX_SAFE_INTEGER;
    return {
      owner,
      key: rootCascadeKey(selector3, side, [(layer === null || layer === void 0 ? void 0 : layer.name) || "", value2], priority),
      side,
      value: value2,
      priority,
      rank: [
        Number(Boolean(priority)),
        inline2,
        priority ? -order : order,
        ...specificity
      ]
    };
  }
  function hasUnresolvedInsets(style) {
    const value2 = readDOMMethod(style, "getPropertyValue");
    return aliases.some((name) => value2(name)) || value2("inset") && sides.some((name) => !value2(name));
  }
  function orderedInsets(style) {
    return copyDOMCollection(style).filter((name) => mixedSides.includes(name));
  }
  function inlineDeclarations(root, owner = root, allowLogical = false) {
    const style = elementStyle(root);
    const value2 = readDOMMethod(style, "getPropertyValue");
    if (allowLogical ? insetShorthands.some((name) => value2(name)) : hasUnresolvedInsets(style))
      return;
    const declared = allowLogical ? orderedInsets(style) : sides;
    return declared.flatMap((side) => {
      const declaration = readDeclaration(owner, style, side, "", [1, 0, 0, 0]);
      return declaration ? [declaration] : [];
    });
  }
  function rulesFor(root, owner, rules, scope, layer, keys = /* @__PURE__ */ new Set()) {
    var _a;
    const declarations = [];
    const { layers } = scope;
    for (let index = 0; index < readDOMProperty(rules, "length"); index += 1) {
      const rule = readDOMProperty(rules, index);
      if (readDOMProperty(rule, "type") !== 1) {
        if (!layers || layer || !layerRule.test(readDOMProperty(rule, "cssText")))
          return;
        const group2 = rule;
        const children = readDOMProperty(group2, "cssRules");
        const names = children ? [readDOMProperty(group2, "name")] : readDOMProperty(rule, "nameList");
        if (!(names === null || names === void 0 ? void 0 : names.length))
          return;
        const list = copyDOMCollection(names);
        if (list.some((name) => !layerName.test(name)))
          return;
        list.forEach((name) => {
          if (!layers.has(name))
            layers.set(name, layers.size + 1);
        });
        if (children) {
          const [name] = list;
          const found = rulesFor(root, owner, children, scope, { name, order: layers.get(name) }, keys);
          if (!found)
            return;
          declarations.push(...found);
        }
        continue;
      }
      const styleRule = rule;
      const selector3 = readDOMProperty(styleRule, "selectorText");
      if (styleAttribute.test(selector3) || ((_a = readDOMProperty(styleRule, "cssRules")) === null || _a === void 0 ? void 0 : _a.length))
        return;
      const style = readDOMProperty(styleRule, "style");
      const value2 = readDOMMethod(style, "getPropertyValue");
      const logical = scope.allowLogical && logicalSides.some((side) => value2(side));
      if (logical ? insetShorthands.some((name) => value2(name)) : hasUnresolvedInsets(style))
        return;
      if (scope.flow && !sameFlow(style, scope.flow, true))
        scope.changesFlow = true;
      const group = logical ? sides.some((side) => value2(side)) ? mixedSides : logicalSides : sides;
      if (!group.some((side) => value2(side)))
        continue;
      scope.sideGroup = scope.sideGroup && scope.sideGroup !== group ? mixedSides : group;
      if (!simpleSelector.test(selector3))
        return;
      if (!matches2(root, selector3))
        continue;
      const weight = [
        0,
        (selector3.match(/#/g) || []).length,
        (selector3.match(/\./g) || []).length,
        Number(/^[a-z]/.test(selector3))
      ];
      const declared = group === mixedSides ? orderedInsets(style) : group;
      for (let index2 = 0; index2 < declared.length; index2 += 1) {
        const side = declared[index2];
        const declaration = readDeclaration(owner, style, side, selector3, weight, layer);
        if (!declaration)
          continue;
        if (keys.has(declaration.key))
          return;
        keys.add(declaration.key);
        declarations.push(declaration);
      }
    }
    return declarations;
  }
  function textRules(root, owner, scope, native) {
    const text = nodeProperty(owner, "textContent") || "";
    if (readDOMProperty(owner, "localName") !== "style" || /@import\b|\\/i.test(text))
      return;
    const attribute = readDOMMethod(owner, "getAttribute");
    if (![null, "", "text/css"].includes(attribute("type")) || ![null, "", "all"].includes(attribute("media")))
      return;
    return readRootStyleRules(text, (rules) => {
      if (native && (native.length !== rules.length || copyDOMCollection(rules).some((rule, index) => rule.cssText !== readDOMProperty(native, index).cssText)))
        return;
      return rulesFor(root, owner, rules, scope);
    });
  }
  function sameFlow(style, flow, allowMissing = false) {
    const value2 = readDOMMethod(style, "getPropertyValue");
    return Array.from(flow).every(([name, expected]) => {
      const declared = value2(name);
      return declared === expected || !declared && (allowMissing || name.startsWith("-webkit-"));
    });
  }
  function insetAliasPlan(computed, clone, flow) {
    if (!sameFlow(clone, flow))
      return;
    const value2 = readDOMMethod(computed, "getPropertyValue");
    const mode = flow.get("writing-mode") || "";
    const x = ["left", "right"];
    const y = ["top", "bottom"];
    const axes = mode === "horizontal-tb" ? [y, x] : /^vertical-(rl|lr)$/.test(mode) ? [x, y] : void 0;
    if (!axes)
      return;
    let aliases2 = [/* @__PURE__ */ new Map()];
    for (let index = 0; index < axes.length; index += 1) {
      const pair = axes[index];
      const logical = logicalSides.slice(index * 2, index * 2 + 2);
      const candidates2 = [pair, [pair[1], pair[0]]].filter((order) => order.every((side, i) => {
        const name = logical[i];
        const inset = value2(name);
        return inset && inset === value2(side) && value2(name.replace("inset-", "padding-")) === value2("padding-" + side);
      }));
      if (!candidates2.length)
        return;
      aliases2 = aliases2.flatMap((mapping) => candidates2.map((order) => {
        const candidate = new Map(mapping);
        order.forEach((side, i) => candidate.set(logical[i], side));
        return candidate;
      }));
    }
    return { aliases: aliases2, flow };
  }
  function winners(declarations, aliases2) {
    const result = /* @__PURE__ */ new Map();
    declarations.forEach((item) => {
      const side = (aliases2 === null || aliases2 === void 0 ? void 0 : aliases2.get(item.side)) || item.side;
      const previous = result.get(side);
      const difference = previous && item.rank.map((value2, index) => value2 - previous.rank[index]).find((value2) => value2 !== 0);
      if (!difference || difference > 0)
        result.set(side, item);
    });
    return result;
  }
  function retainedInsetChanges(cascades, declarations, authored, root) {
    let agreed;
    for (let index = 0; index < cascades.length; index += 1) {
      const { aliases: aliases2, sourceWinners } = cascades[index];
      const final = winners(declarations, aliases2);
      const changes = /* @__PURE__ */ new Map();
      sourceWinners.forEach((old, side) => {
        const winner = final.get(side);
        if (winner && winner.owner === old.owner && winner.key === old.key) {
          if (old.owner !== root || !authored.some((item) => item.side === side))
            changes.set(side, old.priority);
        }
      });
      const previous = agreed;
      if (previous && (previous.size !== changes.size || Array.from(changes).some(([side, priority]) => previous.get(side) !== priority)))
        return void 0;
      agreed = changes;
    }
    return agreed;
  }
  function overlaps(root, rules, original, scope, nested = false) {
    return copyDOMCollection(rules).some((rule) => {
      var _a;
      const type = readDOMProperty(rule, "type");
      if (type === 3 || ((_a = scope.layers) === null || _a === void 0 ? void 0 : _a.size) && type !== 1 && layerRule.test(readDOMProperty(rule, "cssText")))
        return true;
      const group = readDOMProperty(rule, "cssRules");
      if ((group === null || group === void 0 ? void 0 : group.length) && overlaps(root, group, original, scope, true))
        return true;
      const styleRule = rule;
      const style = readDOMProperty(styleRule, "style");
      if (!style)
        return false;
      const value2 = readDOMMethod(style, "getPropertyValue");
      const priority = readDOMMethod(style, "getPropertyPriority");
      const conflicting = scope.sideGroup !== sides ? allInsets.some((name) => value2(name)) : Array.from(original.values()).some(({ side, priority: importance, rank }) => !rank[1] && [side, "inset", ...aliases].some((name) => value2(name) && (!importance || priority(name))));
      return conflicting && (nested || type !== 1 || matches2(root, readDOMProperty(styleRule, "selectorText")));
    });
  }
  function clearRootInsetProperties(style) {
    const remove = readDOMMethod(style, "removeProperty");
    remove("inset");
    remove("inset-block");
    remove("inset-inline");
  }
  function prepareRetainedInsets(source, clone, children, options, computed) {
    var _a, _b, _c;
    const task = getTask(options);
    const owner = nodeProperty(source, "ownerDocument");
    const sourceInline = inlineDeclarations(source, clone);
    const hasCloneHooks = Boolean(options.onClone || options.onCloneNode || ((_a = options.plugins) === null || _a === void 0 ? void 0 : _a.some(({ transformClone }) => transformClone)));
    if (!task || nodeRoot(source) !== owner || ((_b = options.style) === null || _b === void 0 ? void 0 : _b.cssText) != null || !sourceInline || sourceInline.some(({ priority }) => !priority) || sourceInline.length > 0 && hasCloneHooks)
      return;
    try {
      const sheets = /* @__PURE__ */ new Set();
      const value2 = readDOMMethod(computed, "getPropertyValue");
      const flow = new Map(flowProperties.map((name) => [name, value2(name)]));
      const scope = {
        layers: hasCloneHooks ? void 0 : /* @__PURE__ */ new Map(),
        allowLogical: true,
        flow,
        sideGroup: sourceInline.length ? sides : void 0
      };
      const declarations = [...sourceInline];
      for (let index = 0; index < children.length; index += 1) {
        const child = children[index];
        const original = task.getCloneSource(child);
        if (!original || readDOMProperty(original, "localName") !== "style" || nodeProperty(original, "textContent") !== nodeProperty(child, "textContent"))
          return;
        const sheet = readDOMProperty(original, "sheet");
        if (!sheet || readDOMProperty(sheet, "disabled"))
          return;
        const found = textRules(source, child, scope, readDOMProperty(sheet, "cssRules"));
        if (!found)
          return;
        sheets.add(sheet);
        declarations.push(...found);
      }
      const layered = Boolean((_c = scope.layers) === null || _c === void 0 ? void 0 : _c.size);
      const sideGroup = scope.sideGroup || sides;
      const style = elementStyle(clone);
      const mixed = sideGroup === mixedSides;
      let aliasPlan;
      if (mixed || hasCloneHooks && sideGroup === logicalSides) {
        if (layered || scope.changesFlow || sourceInline.length || mixed && (!declarations.some(({ side }) => side.startsWith("inset-")) || !declarations.some(({ side }) => !side.startsWith("inset-"))))
          return;
        aliasPlan = insetAliasPlan(computed, style, flow);
        if (!aliasPlan)
          return;
      }
      const cascades = ((aliasPlan === null || aliasPlan === void 0 ? void 0 : aliasPlan.aliases) || [void 0]).map((aliases2) => ({
        aliases: aliases2,
        sourceWinners: winners(declarations, aliases2)
      }));
      if (cascades.some(({ sourceWinners }) => !sourceWinners.size || Array.from(sourceWinners.values()).some(({ value: value3 }) => !fixedInset.test(value3))))
        return;
      const external = [
        ...copyDOMCollection(readDOMProperty(owner, "styleSheets")),
        ...readDOMProperty(owner, "adoptedStyleSheets") || []
      ];
      const logical = sideGroup !== sides;
      if (logical && (layered || cascades.some(({ sourceWinners }) => Array.from(sourceWinners.values()).every(({ value: value3 }) => parseFloat(value3) === 0))))
        return;
      if (layered || logical) {
        const retained = Array.from(sheets);
        const ordered = external.filter((sheet) => sheets.has(sheet));
        if (retained.length !== ordered.length || retained.some((sheet, index) => {
          const media = readDOMProperty(readDOMProperty(sheet, "media"), "mediaText").trim().toLowerCase();
          return sheet !== ordered[index] || media !== "" && media !== "all";
        }))
          return;
      }
      if (external.some((sheet) => !sheets.has(sheet) && !readDOMProperty(sheet, "disabled") && overlaps(source, readDOMProperty(sheet, "cssRules"), cascades[0].sourceWinners, scope)))
        return;
      const baseline = copyDOMCollection(style).filter((name) => copiedInset.test(name)).map((name) => ({
        name,
        value: readDOMMethod(style, "getPropertyValue")(name),
        priority: readDOMMethod(style, "getPropertyPriority")(name)
      }));
      clearRootInsetProperties(style);
      return { layered, sideGroup, flow: aliasPlan === null || aliasPlan === void 0 ? void 0 : aliasPlan.flow, cascades, sourceInline, baseline };
    } catch (_d) {
      return;
    }
  }
  function finishRetainedInsets(plan, root) {
    if (!plan)
      return;
    const style = elementStyle(root);
    const set = readDOMMethod(style, "setProperty");
    try {
      const { flow } = plan;
      const hasAliases = flow !== void 0;
      const authored2 = inlineDeclarations(root, root, hasAliases);
      const logical = plan.sideGroup !== sides;
      const scope = {
        layers: plan.layered ? /* @__PURE__ */ new Map() : void 0,
        allowLogical: logical,
        flow,
        sideGroup: plan.sideGroup
      };
      const sheets = styleNodes(root).map((sheet) => textRules(root, sheet, scope));
      const declarations = authored2 && sheets.every((sheet) => sheet !== void 0) ? [
        ...sheets.flatMap((sheet) => sheet || []),
        ...plan.sourceInline.filter(({ side }) => !authored2.some((item) => item.side === side)),
        ...authored2
      ] : void 0;
      if (authored2 && declarations && scope.sideGroup === plan.sideGroup && (!logical || hasAliases || !authored2.length) && (!flow || !scope.changesFlow && sameFlow(style, flow)) && (!(plan.layered || logical) || declarations.every(({ value: value2 }) => value2 === "auto" || fixedInset.test(value2)))) {
        const changes = retainedInsetChanges(plan.cascades, declarations, authored2, root);
        if (changes) {
          changes.forEach((priority, side) => set(side, "auto", priority));
          return;
        }
      }
    } catch (_a) {
    }
    const authored = new Set(copyDOMCollection(style));
    const restored = plan.baseline.filter(({ name }) => !authored.has(name)).map(({ name, value: value2, priority }) => `${name}:${value2}${priority ? " !important" : ""};`).join("");
    if (restored)
      writeDOMProperty(style, "cssText", restored + readDOMProperty(style, "cssText"));
  }

  // node_modules/html-to-image/es/content-visibility.js
  var cv = "content-visibility";
  var contain = "contain";
  var html3 = "http://www.w3.org/1999/xhtml";
  function elements(root) {
    const result = [];
    const pending2 = [root];
    while (pending2.length) {
      const node = pending2.pop();
      if (nodeProperty(node, "nodeType") === Node.ELEMENT_NODE)
        result.push(node);
      const children = [];
      let child = nodeProperty(node, "firstChild");
      while (child) {
        children.push(child);
        child = nodeProperty(child, "nextSibling");
      }
      for (let i = children.length - 1; i >= 0; i -= 1)
        pending2.push(children[i]);
    }
    return result;
  }
  function property2(style, name) {
    return readDOMMethod(style, "getPropertyValue")(name).trim().toLowerCase();
  }
  function markActiveContents(nodes, candidates2, plan) {
    var _a;
    const check = (_a = Object.getOwnPropertyDescriptor(Element.prototype, "checkVisibility")) === null || _a === void 0 ? void 0 : _a.value;
    if (typeof check !== "function")
      return;
    const descendantVisible = /* @__PURE__ */ new WeakMap();
    for (let i = nodes.length - 1; i >= 0; i -= 1) {
      const node = nodes[i];
      const descendant = descendantVisible.get(node) === true;
      if (candidates2.has(node))
        plan.sources.set(node, descendant);
      let optionRead = false;
      const options = {
        get contentVisibilityAuto() {
          optionRead = true;
          return true;
        }
      };
      let visible = false;
      try {
        visible = Boolean(Reflect.apply(check, node, [options])) && optionRead;
      } catch (_b) {
      }
      if (i && (descendant || visible)) {
        const parent = nodeProperty(node, "parentElement");
        if (parent)
          descendantVisible.set(parent, true);
      }
    }
  }
  function prepareContentVisibility(source) {
    const plan = {
      sources: /* @__PURE__ */ new WeakMap(),
      targets: [],
      nonce: Math.random().toString(36).slice(2),
      disposed: false
    };
    const nodes = elements(source);
    const candidates2 = /* @__PURE__ */ new Set();
    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      if (elementProperty(node, "namespaceURI") !== html3)
        continue;
      try {
        const owner = nodeProperty(node, "ownerDocument");
        const view = readDOMProperty(owner, "defaultView");
        if (!view)
          continue;
        const style = readDOMMethod(view, "getComputedStyle")(node);
        if (property2(style, cv) === "auto" && !["none", "contents"].includes(property2(style, "display")))
          candidates2.add(node);
      } catch (_a) {
      }
    }
    if (candidates2.size)
      markActiveContents(nodes, candidates2, plan);
    return plan;
  }
  function bindContentVisibility(plan, source, clone, selected) {
    void selected;
    if (!plan || plan.disposed || !plan.sources.get(source) || elementProperty(clone, "namespaceURI") !== html3 || !elementStyle(clone))
      return;
    plan.targets.push(clone);
  }
  function skeleton(text) {
    if (text.includes("\\"))
      return;
    let plain = "", quote = "", comment = false;
    for (let i = 0; i < text.length; i += 1) {
      const char = text[i], next = text[i + 1];
      if (comment) {
        plain += " ";
        if (char === "*" && next === "/") {
          comment = false;
          plain += " ";
          i += 1;
        }
        continue;
      }
      if (quote) {
        plain += " ";
        if (char === quote)
          quote = "";
        continue;
      }
      if (char === "/" && next === "*") {
        comment = true;
        plain += "  ";
        i += 1;
        continue;
      }
      if (char === '"' || char === "'") {
        quote = char;
        plain += " ";
        continue;
      }
      plain += char;
    }
    if (quote || comment || plain.includes("@") || /\[[^\]]*\bstyle\b|\battr\s*\(\s*style\b/i.test(plain))
      return;
    return plain;
  }
  function branches(selector3) {
    const plain = skeleton(selector3);
    if (plain == null)
      return;
    const result = [];
    let start = 0, round = 0, square = 0;
    for (let i = 0; i <= plain.length; i += 1) {
      const char = plain[i];
      if (char === "(")
        round += 1;
      if (char === ")")
        round -= 1;
      if (char === "[")
        square += 1;
      if (char === "]")
        square -= 1;
      if (char === "," && !round && !square || i === plain.length) {
        const value2 = selector3.slice(start, i).trim();
        if (!value2)
          return;
        result.push(value2);
        start = i + 1;
      }
    }
    return round || square ? void 0 : result;
  }
  function parseSheet(node) {
    try {
      return parseLiteralSheet(node);
    } catch (_a) {
      return;
    }
  }
  function parseLiteralSheet(node) {
    const text = nodeProperty(node, "textContent") || "";
    const plain = skeleton(text);
    if (plain == null)
      return;
    const media = readDOMMethod(node, "getAttribute")("media") || "";
    const type = readDOMMethod(node, "getAttribute")("type") || "";
    if (media && media.toLowerCase() !== "all" || type && type.toLowerCase() !== "text/css")
      return;
    const marks = [];
    for (let i = 0; i < plain.length; i += 1)
      if (plain[i] === "{" || plain[i] === "}")
        marks.push(i);
    if (marks.length % 2)
      return;
    const xml = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg"/>', "image/svg+xml");
    const parser = readDOMMethod(xml, "createElementNS")("http://www.w3.org/2000/svg", "style");
    writeDOMProperty(parser, "textContent", text);
    readDOMMethod(readDOMProperty(xml, "documentElement"), "appendChild")(parser);
    try {
      const sheet = readDOMProperty(parser, "sheet");
      if (!sheet || readDOMProperty(readDOMProperty(sheet, "cssRules"), "length") !== marks.length / 2)
        return;
      const rules = [];
      let previous = 0;
      for (let n = 0; n < marks.length; n += 2) {
        const open = marks[n], close = marks[n + 1];
        if (plain[open] !== "{" || plain[close] !== "}")
          return;
        const parsed = readDOMProperty(readDOMProperty(sheet, "cssRules"), n / 2);
        if (readDOMProperty(parsed, "type") !== 1)
          return;
        const css = readDOMProperty(parsed, "style");
        if (property2(css, "all"))
          return;
        const selector3 = text.slice(previous, open).trim();
        const selectors = branches(selector3);
        if (!selectors)
          return;
        const declarations = [];
        let start = open + 1, round = 0, square = 0;
        for (let i = start; i <= close; i += 1) {
          const char = plain[i];
          if (char === "(")
            round += 1;
          if (char === ")")
            round -= 1;
          if (char === "[")
            square += 1;
          if (char === "]")
            square -= 1;
          if ((char !== ";" || round || square) && i !== close)
            continue;
          const colon = plain.indexOf(":", start);
          if (colon >= start && colon < i) {
            const field = plain.slice(start, colon).trim().toLowerCase();
            if (field === "all")
              return;
            if (field === cv || field === contain) {
              const rawValue = plain.slice(colon + 1, i).trim();
              const priority = /!\s*important\s*$/i.test(rawValue) ? "important" : "";
              const value2 = rawValue.replace(/!\s*important\s*$/i, "").trim().toLowerCase();
              if (field === cv && !["auto", "visible", "hidden"].includes(value2) || field === contain && !withAutoContainment(value2))
                return;
              declarations.push({
                start,
                end: char === ";" ? i + 1 : i,
                field,
                value: value2,
                priority
              });
            }
          }
          start = i + 1;
        }
        if (round || square || [cv, contain].some((field) => Boolean(property2(css, field)) !== declarations.some((d) => d.field === field)))
          return;
        if (declarations.length && readDOMProperty(parsed, "selectorText").includes("::"))
          return;
        rules.push({ end: close + 1, branches: selectors, declarations });
        previous = close + 1;
      }
      if (plain.slice(previous).trim())
        return;
      return { node, text, rules };
    } finally {
      readDOMMethod(parser, "remove")();
    }
  }
  function finalSheets(root) {
    const result = [];
    const nodes = elements(root);
    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      const local = elementProperty(node, "localName").toLowerCase();
      if (local === "link") {
        const rel = readDOMMethod(node, "getAttribute")("rel") || "";
        if (rel.toLowerCase().split(/\s+/).includes("stylesheet"))
          return;
      }
      if (local === "style") {
        const parsed = parseSheet(node);
        if (!parsed)
          return;
        result.push(parsed);
      }
    }
    return result;
  }
  function targetPath(root, target) {
    const parts2 = [];
    let node = target;
    while (node !== root) {
      const parent = nodeProperty(node, "parentElement");
      if (!parent)
        return;
      const children = elementProperty(parent, "children");
      let found = -1;
      for (let i = 0; i < readDOMProperty(children, "length"); i += 1)
        if (readDOMProperty(children, i) === node)
          found = i + 1;
      if (found < 0)
        return;
      parts2.unshift(found);
      node = parent;
    }
    return "*|*:root > *|foreignObject > *|*:nth-child(1)" + parts2.map((part) => ` > *|*:nth-child(${part})`).join("");
  }
  function withAutoContainment(value2) {
    const expanded = value2 === "strict" ? "size layout style paint" : value2 === "content" ? "layout style paint" : value2;
    const tokens = !expanded || expanded === "none" ? [] : expanded.split(/\s+/);
    if (tokens.some((token) => !["size", "inline-size", "layout", "style", "paint"].includes(token)) || tokens.includes("size") && tokens.includes("inline-size"))
      return;
    const result = /* @__PURE__ */ new Set([...tokens, "layout", "style", "paint"]);
    return ["size", "inline-size", "layout", "style", "paint"].filter((token) => result.has(token)).join(" ");
  }
  var privateDeclarations = (field, value2, priority, prefix) => {
    const important = priority ? " !important" : "";
    return field === cv ? `${prefix}v:${value2 === "auto" ? "visible" : value2}${important};${prefix}s:var(${prefix}${value2 === "auto" ? "a" : "c"})${important};` : `${prefix}c:${value2 || "none"}${important};${prefix}a:${withAutoContainment(value2)}${important};`;
  };
  function finishContentVisibility(plan, root) {
    var _a;
    if (!plan || plan.disposed)
      return;
    try {
      const contains2 = (_a = Object.getOwnPropertyDescriptor(Node.prototype, "contains")) === null || _a === void 0 ? void 0 : _a.value;
      if (typeof contains2 !== "function" || !plan.targets.length)
        return;
      const targets = plan.targets.filter((target) => Reflect.apply(contains2, root, [target]));
      if (!targets.length)
        return;
      const sheets = finalSheets(root);
      if (!sheets)
        return;
      const inline2 = targets.map((target) => {
        const style = elementStyle(target);
        return {
          target,
          style,
          visibility: property2(style, cv),
          containment: property2(style, contain),
          cvPriority: readDOMMethod(style, "getPropertyPriority")(cv),
          containPriority: readDOMMethod(style, "getPropertyPriority")(contain)
        };
      });
      if (inline2.some((value2) => property2(value2.style, "all") || value2.visibility && !["auto", "visible", "hidden"].includes(value2.visibility) || !withAutoContainment(value2.containment)))
        return;
      const relevant = sheets.filter((sheet) => sheet.rules.some((rule) => rule.declarations.length));
      if (!relevant.length) {
        inline2.forEach((value2) => {
          if (value2.visibility !== "auto")
            return;
          readDOMMethod(value2.style, "setProperty")(cv, "visible", value2.cvPriority);
          readDOMMethod(value2.style, "setProperty")(contain, withAutoContainment(value2.containment), value2.containPriority);
        });
        return;
      }
      const nonce = `--hti-cv-${plan.nonce}-`;
      if ((nodeProperty(root, "textContent") || "").includes(nonce) || elements(root).some((node) => {
        const attrs = elementProperty(node, "attributes");
        for (let i = 0; i < readDOMProperty(attrs, "length"); i += 1)
          if ((nodeProperty(readDOMProperty(attrs, i), "nodeValue") || "").includes(nonce))
            return true;
        return false;
      }))
        return;
      const paths = targets.map((target) => targetPath(root, target));
      if (paths.some((path3) => !path3))
        return;
      const prefixes = targets.map((_, index) => `${nonce}${index}-`);
      const output = relevant.map((sheet) => {
        const edits = [];
        sheet.rules.forEach((rule) => {
          const restores = [];
          rule.declarations.forEach((declaration) => {
            edits.push({
              start: declaration.start,
              end: declaration.end,
              text: prefixes.map((prefix) => privateDeclarations(declaration.field, declaration.value, declaration.priority, prefix)).join("")
            });
            restores.push(sheet.text.slice(declaration.start, declaration.end).trim().replace(/;?$/, ";"));
          });
          if (restores.length)
            edits.push({
              start: rule.end,
              end: rule.end,
              text: `${rule.branches.map((branch) => `${branch}:not(:where(${paths.join(",")}))`).join(",")}{${restores.join("")}}`
            });
        });
        let text = sheet.text;
        edits.sort((a, b) => b.start - a.start).forEach((edit) => {
          text = text.slice(0, edit.start) + edit.text + text.slice(edit.end);
        });
        return { node: sheet.node, text };
      });
      const defaults2 = paths.map((path3, index) => {
        const prefix = prefixes[index];
        return `:where(${path3}){${prefix}v:visible;${prefix}c:none;${prefix}a:layout style paint;${prefix}s:var(${prefix}c);${cv}:var(${prefix}v);${contain}:var(${prefix}s)}`;
      }).join("");
      output[0].text = defaults2 + output[0].text;
      output.forEach((sheet) => writeDOMProperty(sheet.node, "textContent", sheet.text));
      inline2.forEach((value2, index) => {
        readDOMMethod(value2.style, "removeProperty")(cv);
        readDOMMethod(value2.style, "removeProperty")(contain);
        const declarations = (value2.visibility ? privateDeclarations(cv, value2.visibility, value2.cvPriority, prefixes[index]) : "") + (value2.containment ? privateDeclarations(contain, value2.containment, value2.containPriority, prefixes[index]) : "");
        const pairs = declarations.split(";").filter(Boolean);
        pairs.forEach((pair) => {
          const colon = pair.indexOf(":");
          const priority = / !important$/.test(pair) ? "important" : "";
          readDOMMethod(value2.style, "setProperty")(pair.slice(0, colon), pair.slice(colon + 1).replace(/ !important$/, ""), priority);
        });
      });
    } finally {
      disposeContentVisibility(plan);
    }
  }
  function disposeContentVisibility(plan) {
    if (plan) {
      plan.disposed = true;
      plan.targets.length = 0;
    }
  }

  // node_modules/html-to-image/es/root-layout.js
  function insetDescendants(clone) {
    const descendants = copyDOMCollection(Reflect.apply(Element.prototype.querySelectorAll, clone, [
      'style,link[rel~="stylesheet" i],[style*="fixed" i]'
    ]));
    const styleNodes2 = descendants.filter((node) => ["style", "link"].includes(elementProperty(node, "localName")));
    const fixed = descendants.filter((node) => {
      var _a;
      return ((_a = elementProperty(node, "namespaceURI") === "http://www.w3.org/1999/xhtml" ? elementStyle(node) : readDOMProperty(node, "style")) === null || _a === void 0 ? void 0 : _a.position) === "fixed";
    });
    return { styleNodes: styleNodes2, fixed };
  }
  function normalizeRootInsets(source, clone, computed, options, fixedHooks, fractionalFixed) {
    const value2 = readDOMMethod(computed, "getPropertyValue");
    const tag = elementProperty(source, "localName");
    if (!["absolute", "relative", "fixed"].includes(value2("position")) || !/^(block|flow-root|flex|grid)$/.test(value2("display")) || /^(html|body|canvas|iframe|img|video|input|select|textarea|embed|object)$/.test(tag) || value2("transform") !== "none" || ["translate", "rotate", "scale"].some((name) => !["", "none"].includes(value2(name))) || !["left", "right", "top", "bottom"].some((side) => Math.abs(parseFloat(value2(side))) > 0))
      return;
    const box = fixedOriginBox(source);
    if (!box || !readDOMProperty(box, "width") || !readDOMProperty(box, "height"))
      return;
    const animations2 = Element.prototype.getAnimations;
    if (animations2 && Reflect.apply(animations2, source, []).length)
      return;
    const { styleNodes: styleNodes2, fixed } = insetDescendants(clone);
    if (styleNodes2.length)
      return fixed.length || !["left", "top", "width", "height"].every((key) => Number.isInteger(readDOMProperty(box, key))) ? void 0 : prepareRetainedInsets(source, clone, styleNodes2, options, computed);
    if (fixedHooks && fixed.length) {
      if (fixedHooks.baseline.size !== fixed.length || fixed.some((node) => !fixedHooks.baseline.has(node)))
        return;
      fixedHooks.root = {
        layout: fixedLayoutKey(elementStyle(clone)),
        sourceBox: fixedOriginBoxKey(box)
      };
      return;
    }
    rebaseRootInsets(clone, fixed.length ? externalFixedOffsets(source, clone, fixed, box, options, void 0, fractionalFixed) : []);
  }
  function finishFixedHookInsets(hooks, source, clone, options) {
    const root = hooks.root;
    try {
      if (!root)
        return;
      const current = fixedOriginBox(source);
      if (!current || root.sourceBox !== fixedOriginBoxKey(current) || root.layout !== fixedLayoutKey(elementStyle(clone)))
        return;
      const { styleNodes: styleNodes2, fixed } = insetDescendants(clone);
      if (styleNodes2.length)
        return;
      rebaseRootInsets(clone, externalFixedOffsets(source, clone, fixed, current, options, hooks.baseline, hooks.fractional));
    } finally {
      hooks.root = void 0;
      hooks.baseline.clear();
    }
  }
  function rebaseRootInsets(clone, offsets) {
    if (!offsets)
      return;
    offsets.forEach(({ style, left, top }) => {
      clearRootInsetProperties(style);
      const set = readDOMMethod(style, "setProperty");
      set("left", `${left}px`);
      set("top", `${top}px`);
    });
    clearRootInsetProperties(elementStyle(clone));
  }
  function prepareRootLayout(source, options, documentViewport, allowFractionalFixed = false) {
    const margins = /* @__PURE__ */ new WeakMap();
    const targets = /* @__PURE__ */ new Map([[source, ["margin-top", "margin-right", "margin-bottom", "margin-left"]]]);
    const cache = /* @__PURE__ */ new WeakMap();
    const empty = /* @__PURE__ */ new WeakMap();
    const sourceDocument = nodeProperty(source, "ownerDocument");
    const view = readDOMProperty(sourceDocument, "defaultView") || window;
    const computed = (node, pseudo) => readDOMMethod(view, "getComputedStyle")(node, pseudo);
    const facts = (node, sourceStyle) => {
      const saved = cache.get(node);
      if (saved)
        return saved;
      const style = sourceStyle !== null && sourceStyle !== void 0 ? sourceStyle : computed(node);
      const value2 = (name) => readDOMMethod(style, "getPropertyValue")(name);
      const zero4 = (name) => parseFloat(value2(name)) === 0;
      const display = value2("display");
      const position = value2("position");
      let parent = getStyleParent(node);
      let parentDisplay = "";
      while (parent) {
        parentDisplay = readDOMMethod(computed(parent), "getPropertyValue")("display");
        if (parentDisplay !== "contents")
          break;
        parent = getStyleParent(parent);
      }
      const item = /^(inline-)?(flex|grid)$/.test(parentDisplay);
      const pseudoContent = (selector3) => readDOMMethod(computed(node, selector3), "getPropertyValue")("content");
      const ownChildren = elementProperty(node, "namespaceURI") === "http://www.w3.org/1999/xhtml" && !elementProperty(node, "shadowRoot") && elementProperty(node, "localName") !== "slot";
      const result = {
        block: ownChildren && display === "block" && value2("writing-mode") === "horizontal-tb" && value2("clear") === "none",
        inFlow: display !== "none" && value2("float") === "none" && !/^(absolute|fixed)$/.test(position),
        boundary: item || // HTML's anonymous fieldset/button content and rendered legend have
        // formatting boundaries which computed display alone does not expose.
        /^(fieldset|legend|button|img|canvas|video|iframe|embed|object|input|select|textarea)$/.test(elementProperty(node, "localName")) || /flex|grid|flow-root|inline-block|table/.test(display) || value2("float") !== "none" || /^(absolute|fixed)$/.test(position) || value2("overflow-x") !== "visible" || value2("overflow-y") !== "visible" || value2("contain") !== "none" || !["", "normal"].includes(value2("container-type")) || !["", "visible"].includes(value2("content-visibility")) || !["", "auto"].includes(value2("column-count")) || !["", "auto"].includes(value2("column-width")) || !["", "none"].includes(value2("column-span")),
        pseudo: [pseudoContent("::before"), pseudoContent("::after")].some((content) => content !== "none" && content !== "normal"),
        whiteSpace: value2("white-space"),
        marginTop: parseFloat(value2("margin-top")),
        marginBottom: parseFloat(value2("margin-bottom")),
        topEdges: zero4("border-top-width") && zero4("padding-top"),
        bottomEdges: zero4("border-bottom-width") && zero4("padding-bottom"),
        throughHeight: zero4("min-height") && (value2("height") === "auto" || zero4("height")),
        item
      };
      cache.set(node, result);
      return result;
    };
    const textBarrier = (node, parent) => {
      if (nodeProperty(node, "nodeType") !== Node.TEXT_NODE)
        return false;
      const text = nodeProperty(node, "textContent") || "";
      return text.trim() !== "" || text !== "" && parent.whiteSpace !== "normal";
    };
    const through = (node) => {
      const pending2 = [{ node, visited: false }];
      while (pending2.length) {
        const frame = pending2.pop();
        if (empty.has(frame.node))
          continue;
        const f = facts(frame.node);
        if (!f.block || f.boundary || f.pseudo || !f.topEdges || !f.bottomEdges || !f.throughHeight) {
          empty.set(frame.node, false);
          continue;
        }
        const children = nodeProperty(frame.node, "childNodes");
        if (!frame.visited)
          pending2.push({ node: frame.node, visited: true });
        let result = true;
        for (let i = 0; i < readDOMProperty(children, "length"); i += 1) {
          const child = readDOMProperty(children, i);
          if (textBarrier(child, f)) {
            result = false;
            break;
          }
          if (nodeProperty(child, "nodeType") !== Node.ELEMENT_NODE)
            continue;
          const element = child;
          if (!facts(element).inFlow)
            continue;
          if (frame.visited)
            result = result && empty.get(element) === true;
          else
            pending2.push({ node: element, visited: false });
        }
        if (frame.visited || !result)
          empty.set(frame.node, result);
      }
      return empty.get(node) === true;
    };
    const connect = (node, edge) => {
      const f = facts(node);
      const margin = edge === "top" ? f.marginTop : f.marginBottom;
      if (Number.isFinite(margin) && margin !== 0) {
        margins.set(node, Object.assign(Object.assign({}, margins.get(node)), { [edge]: true }));
        const values2 = targets.get(node) || [];
        const property3 = edge === "top" ? "margin-top" : "margin-bottom";
        if (!values2.includes(property3))
          values2.push(property3);
        targets.set(node, values2);
      }
    };
    const scan = (sourceRoot) => {
      const pending2 = [sourceRoot];
      while (pending2.length) {
        const node = pending2.pop();
        const f = facts(node);
        if (!f.block || f.boundary || f.pseudo || !f.topEdges)
          continue;
        const children = nodeProperty(node, "childNodes");
        for (let i = 0; i < readDOMProperty(children, "length"); i += 1) {
          const child = readDOMProperty(children, i);
          if (textBarrier(child, f))
            break;
          if (nodeProperty(child, "nodeType") !== Node.ELEMENT_NODE)
            continue;
          const element = child;
          const childFacts = facts(element);
          if (!childFacts.inFlow)
            continue;
          if (!childFacts.block)
            break;
          connect(element, "top");
          pending2.push(element);
          if (!through(element))
            break;
          connect(element, "bottom");
        }
      }
    };
    const rootStyle = computed(source);
    const root = facts(source, rootStyle);
    if (source !== readDOMProperty(sourceDocument, "documentElement"))
      scan(source);
    const cascade = prepareMarginCascade(source, Array.from(targets).map(([node, properties2]) => ({
      source: node,
      properties: properties2
    })));
    targets.clear();
    const fractionalFixed = allowFractionalFixed && !documentViewport && allowsExternalFixedOffsets(options) && (options.onClone || options.onCloneNode) ? /* @__PURE__ */ new Map() : void 0;
    return {
      margins,
      documentViewport,
      independentRoot: root.item && root.block,
      nestedBlockSize: {
        ends: /* @__PURE__ */ new WeakMap(),
        roots: new WeakSet([source])
      },
      cascade,
      visibility: prepareContentVisibility(source),
      fixedHooks: !documentViewport && (options.onClone || options.onCloneNode) && !options.includeStyleProperties && !options.stylePropertiesForNode && !options.fontEmbedCSS && ["absolute", "relative", "fixed"].includes(readDOMMethod(rootStyle, "getPropertyValue")("position")) && allowsExternalFixedOffsets(options) ? { baseline: /* @__PURE__ */ new Map(), fractional: fractionalFixed } : void 0,
      fractionalFixed
    };
  }
  function normalizeRootLayout(plan, source, clone, isRoot) {
    bindMarginStyle(plan.cascade, source, clone);
    const edges = plan.margins.get(source);
    if (!isRoot && !edges)
      return;
    const style = elementStyle(clone);
    if (!style)
      return;
    const set = (property3, value2) => readDOMMethod(style, "setProperty")(property3, value2);
    if (edges) {
      const value2 = (name) => readDOMMethod(style, "getPropertyValue")(name);
      const priority = (name) => readDOMMethod(style, "getPropertyPriority")(name);
      const preserved = [];
      let ambiguous = false;
      let retainEndAliases = false;
      ["top", "bottom"].forEach((edge) => {
        if (edges[edge])
          return;
        const physical2 = `margin-${edge}`;
        const logical = `margin-block-${edge === "top" ? "start" : "end"}`;
        const physicalValue = value2(physical2);
        const logicalValue = value2(logical);
        if (physicalValue && logicalValue && (physicalValue !== logicalValue || priority(physical2) !== priority(logical))) {
          const physicalPriority = priority(physical2);
          const logicalPriority = priority(logical);
          if (physicalPriority === logicalPriority) {
            ambiguous = true;
            return;
          }
          retainEndAliases = true;
          return;
        }
        const property3 = physicalValue ? physical2 : logical;
        if (value2(property3))
          preserved.push({
            property: physical2,
            value: value2(property3),
            priority: priority(property3)
          });
      });
      if (!ambiguous) {
        if (!retainEndAliases || edges.top)
          readDOMMethod(style, "removeProperty")("margin-block-start");
        if (!retainEndAliases || edges.bottom)
          readDOMMethod(style, "removeProperty")("margin-block-end");
        preserved.forEach((item) => readDOMMethod(style, "setProperty")(item.property, item.value, item.priority));
        const properties2 = [];
        if (edges.top)
          properties2.push("margin-top");
        if (edges.bottom)
          properties2.push("margin-bottom");
        const deferred = bindMarginTarget(plan.cascade, source, clone, properties2);
        if (retainEndAliases && !deferred) {
          properties2.forEach((property3) => readDOMMethod(style, "removeProperty")(property3));
          writeDOMProperty(style, "cssText", properties2.map((property3) => `${property3}:0px;`).join("") + readDOMProperty(style, "cssText"));
        } else
          properties2.forEach((property3) => {
            if (deferred)
              readDOMMethod(style, "removeProperty")(property3);
            else
              set(property3, "0px");
          });
      }
    }
    if (isRoot) {
      const logical = ["block-start", "block-end", "inline-start", "inline-end"];
      logical.forEach((edge) => readDOMMethod(style, "removeProperty")(`margin-${edge}`));
      if (bindMarginTarget(plan.cascade, source, clone, [
        "margin-top",
        "margin-right",
        "margin-bottom",
        "margin-left"
      ]))
        readDOMMethod(style, "removeProperty")("margin");
      else
        set("margin", "0px");
      if (plan.independentRoot)
        set("display", "flow-root");
    }
  }

  // node_modules/html-to-image/es/text-stroke.js
  var htmlNamespace = "http://www.w3.org/1999/xhtml";
  var strokeColor = "stroke-color";
  var strokeProperties = [strokeColor];
  var textClip = /(?:^|,)\s*text\s*(?:,|$)/;
  function mayDeclareStrokeColor(root, cache) {
    const cached = cache.get(root);
    if (cached !== void 0)
      return cached;
    let declared = true;
    try {
      const scope = root;
      const document2 = readDOMProperty(root, "nodeType") === Node.DOCUMENT_NODE;
      const sheets = document2 ? readDOMProperty(scope, "styleSheets") : readDOMProperty(scope, "styleSheets");
      const adopted = document2 ? readDOMProperty(scope, "adoptedStyleSheets") : readDOMProperty(scope, "adoptedStyleSheets");
      if (sheets) {
        declared = [
          ...copyDOMCollection(sheets),
          ...copyDOMCollection(adopted || [])
        ].some((sheet) => {
          if (readDOMProperty(sheet, "disabled"))
            return false;
          const rules = relativePaintRules(sheet, strokeProperties);
          return rules.unknown || rules.normal.length > 0;
        });
      }
    } catch (_a) {
    }
    cache.set(root, declared);
    return declared;
  }
  function restoreLegacyTextStroke(source, style, state) {
    const inherited = state.ancestors.has(source);
    if (!inherited && readDOMProperty(source, "namespaceURI") !== htmlNamespace)
      return;
    const value2 = readDOMMethod(style, "getPropertyValue");
    const color = value2(strokeColor);
    if (color !== "rgba(0, 0, 0, 0)" && color !== "transparent" || !inherited && !(parseFloat(value2("-webkit-text-stroke-width")) > 0) && !textClip.test(value2("background-clip")) && !textClip.test(value2("-webkit-background-clip")))
      return;
    if (!inherited) {
      const ancestors = [];
      const getAnimations = readDOMProperty(Element.prototype, "getAnimations");
      for (let node = source; node; node = getStyleParent(node)) {
        if (state.ancestors.has(node))
          break;
        const root = nodeRoot(node);
        if (!root || mayDeclareStrokeColor(root, state.rules))
          return;
        const inline2 = readDOMProperty(node, "namespaceURI") === htmlNamespace ? elementStyle(node) : readDOMProperty(node, "style");
        const authored = inline2 && readDOMMethod(inline2, "getPropertyValue")(strokeColor);
        if (authored && authored !== "initial")
          return;
        if (typeof getAnimations === "function" && Reflect.apply(getAnimations, node, []).length)
          return;
        if (node !== source)
          ancestors.push(node);
      }
      ancestors.forEach((node) => state.ancestors.add(node));
    }
    readDOMMethod(style, "setProperty")(strokeColor, "initial");
  }

  // node_modules/html-to-image/es/progress-appearance.js
  var paint = /^(?:background|border)(?:-|$)/;
  function declaresControlPaint(style) {
    return copyDOMCollection(style).some((property3) => property3 === "all" || paint.test(property3));
  }
  function authorPaintSelectors(document2) {
    var _a;
    const sheets = [
      ...copyDOMCollection(readDOMProperty(document2, "styleSheets")),
      ...copyDOMCollection(readDOMProperty(document2, "adoptedStyleSheets") || [])
    ];
    const visited = /* @__PURE__ */ new Set();
    const selectors = [];
    while (sheets.length) {
      const sheet = sheets.pop();
      if (visited.has(sheet) || readDOMProperty(sheet, "disabled"))
        continue;
      visited.add(sheet);
      const rules = copyDOMCollection(readDOMProperty(sheet, "cssRules"));
      while (rules.length) {
        const rule = rules.pop();
        const type = readDOMProperty(rule, "type");
        if (type === CSSRule.IMPORT_RULE) {
          const imported = readDOMProperty(rule, "styleSheet");
          if (!imported)
            return null;
          sheets.push(imported);
        } else if (type === CSSRule.STYLE_RULE) {
          const styleRule = rule;
          if ((_a = readDOMProperty(styleRule, "cssRules")) === null || _a === void 0 ? void 0 : _a.length)
            return null;
          if (declaresControlPaint(readDOMProperty(styleRule, "style"))) {
            selectors.push(readDOMProperty(styleRule, "selectorText"));
          }
        } else if (type !== CSSRule.KEYFRAMES_RULE && hasDOMProperty("cssRules", rule)) {
          if (!/^@(?:media|supports|container|layer)\b/.test(readDOMProperty(rule, "cssText")))
            return null;
          rules.push(...copyDOMCollection(readDOMProperty(rule, "cssRules")));
        }
      }
    }
    return selectors;
  }
  function restoreNativeProgressAppearance(source, style, cache) {
    const document2 = readDOMProperty(source, "ownerDocument");
    const view = readDOMProperty(document2, "defaultView");
    const navigator2 = view && readDOMProperty(view, "navigator");
    if (!navigator2 || !readDOMProperty(navigator2, "platform").startsWith("Mac") || !/\b(?:Chrome|HeadlessChrome|Chromium)\//.test(readDOMProperty(navigator2, "userAgent")) || nodeRoot(source) !== document2 || elementProperty(source, "assignedSlot") || readDOMProperty(source, "position") < 0 || readDOMMethod(style, "getPropertyValue")("appearance") !== "auto" || declaresControlPaint(elementStyle(source)) || readDOMMethod(source, "getAnimations")().length)
      return;
    let selectors = cache.get(document2);
    if (selectors === void 0) {
      try {
        selectors = authorPaintSelectors(document2);
      } catch (_a) {
        selectors = null;
      }
      cache.set(document2, selectors);
    }
    const matches3 = readDOMMethod(source, "matches");
    if (!selectors || selectors.some((selector3) => /:visited|:scope/.test(selector3) || matches3(selector3)))
      return;
    const remove = readDOMMethod(style, "removeProperty");
    copyDOMCollection(style).forEach((property3) => {
      if (paint.test(property3))
        remove(property3);
    });
  }

  // node_modules/html-to-image/es/inline-style-priority.js
  function prepareInlineStylePriority(text, document2) {
    if (!(text === null || text === void 0 ? void 0 : text.includes("!")))
      return void 0;
    const probe = document2.createElement("div").style;
    probe.cssText = text;
    const important = new Set(copyDOMCollection(probe).filter((name) => probe.getPropertyPriority(name) === "important"));
    if (!important.size)
      return void 0;
    probe.cssText = "";
    return { important, copied: /* @__PURE__ */ new Set(), probe };
  }
  function hasInlinePriority(plan, name) {
    return plan.important.has(name) || plan.important.has("all") && !name.startsWith("--") && name !== "direction" && name !== "unicode-bidi";
  }
  function recordCopiedInlineStyle(plan, name, value2) {
    plan.probe.cssText = "";
    plan.probe.setProperty(name, value2);
    copyDOMCollection(plan.probe).forEach((property3) => plan.copied.add(property3));
  }
  function restoreCopiedInlinePriority(plan, style) {
    plan.copied.forEach((name) => {
      if (hasInlinePriority(plan, name))
        style.setProperty(name, style.getPropertyValue(name), "important");
    });
  }
  function clearInlineStylePriority(plan) {
    plan.probe.cssText = "";
    plan.copied.clear();
    plan.important.clear();
  }

  // node_modules/html-to-image/es/webkit-scrollbar-raster.js
  function supportsScrollbarReadback() {
    return supportedSafari272() && /^(Mac|iPhone|iPad|iPod)/.test(navigator.platform) && typeof VideoFrame === "function";
  }
  async function decodeAtSize(image, source, width, height, options) {
    if (image.naturalWidth === width && image.naturalHeight === height)
      return image;
    const xml = decodeURIComponent(source.slice(source.indexOf(",") + 1));
    const svg = new DOMParser().parseFromString(xml, "image/svg+xml").documentElement;
    if (svg.namespaceURI !== "http://www.w3.org/2000/svg")
      return void 0;
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    return createImage(await svgToDataURL(svg), options);
  }
  async function readScrollbarPixels(image, source, width, height, options) {
    if (typeof VideoFrame !== "function")
      return void 0;
    let frame;
    try {
      const resized = await decodeAtSize(image, source, width, height, options);
      if (!resized)
        return void 0;
      frame = new VideoFrame(resized, { timestamp: 0, alpha: "keep" });
      if (frame.codedWidth !== width || frame.codedHeight !== height)
        return void 0;
      const pixels5 = new Uint8ClampedArray(width * height * 4);
      await frame.copyTo(pixels5, {
        format: "RGBA",
        layout: [{ offset: 0, stride: width * 4 }]
      });
      return new ImageData(pixels5, width, height);
    } catch (_a) {
      return void 0;
    } finally {
      frame === null || frame === void 0 ? void 0 : frame.close();
    }
  }
  function isOpaqueScrollbarRaster(context) {
    try {
      const { width, height } = context.canvas;
      const pixels5 = context.getImageData(0, 0, width, height).data;
      for (let i = 3; i < pixels5.length; i += 4) {
        if (pixels5[i] !== 255)
          return false;
      }
      return true;
    } catch (_a) {
      return false;
    }
  }

  // node_modules/html-to-image/es/clone-scrollbars.js
  var parts = [
    "scrollbar",
    "scrollbar-thumb",
    "scrollbar-track",
    "scrollbar-track-piece",
    "scrollbar-button",
    "scrollbar-corner",
    "resizer"
  ];
  function isUnpaintedCompositedScrollbar(source, style, view, isDocumentViewport) {
    const document2 = readDOMProperty(source, "ownerDocument");
    const body = readDOMProperty(document2, "body");
    if (!body || source === body || readDOMMethod(source, "getRootNode")() !== document2 || readDOMProperty(style, "visibility") !== "visible" || readDOMProperty(style, "resize") !== "none")
      return false;
    if (!isDocumentViewport) {
      for (let element = source; element !== body; element = readDOMProperty(element, "parentElement")) {
        if (!element || readDOMProperty(element, "namespaceURI") !== "http://www.w3.org/1999/xhtml" || readDOMProperty(element, "assignedSlot") || readDOMProperty(element, "shadowRoot"))
          return false;
      }
    }
    if (readDOMProperty(body, "shadowRoot"))
      return false;
    const border = (name) => parseFloat(readDOMMethod(style, "getPropertyValue")(name));
    const occupied = (axis, start, end) => {
      if (isDocumentViewport)
        return readDOMProperty(view, `inner${axis}`) !== readDOMProperty(source, `client${axis}`);
      const borders = [border(start), border(end)];
      return !borders.every(Number.isInteger) || readDOMProperty(source, `offset${axis}`) - readDOMProperty(source, `client${axis}`) !== borders[0] + borders[1];
    };
    if (!readDOMProperty(source, "clientWidth") || !readDOMProperty(source, "clientHeight") || occupied("Width", "border-left-width", "border-right-width") || occupied("Height", "border-top-width", "border-bottom-width"))
      return false;
    const pseudo = readDOMMethod(view, "getComputedStyle")(source, "::-webkit-scrollbar");
    const wouldReserve = (size, overflow, axis) => {
      const length = readDOMProperty(pseudo, size);
      return length.endsWith("px") && parseFloat(length) >= 1 && ["auto", "scroll"].includes(readDOMProperty(style, overflow)) && readDOMProperty(source, `scroll${axis}`) > readDOMProperty(source, `client${axis}`);
    };
    return readDOMProperty(pseudo, "display") !== "none" && (wouldReserve("width", "overflowY", "Height") || wouldReserve("height", "overflowX", "Width"));
  }
  function freezeScrollbarPresence(source, clone, sourceStyle) {
    if (!sourceStyle)
      return;
    const style = readDOMProperty(clone, "style");
    const border = (name) => parseFloat(readDOMMethod(sourceStyle, "getPropertyValue")(name)) || 0;
    const axes = [
      [
        "overflowX",
        "scrollWidth",
        "clientWidth",
        "offsetHeight",
        "clientHeight",
        "border-top-width",
        "border-bottom-width"
      ],
      [
        "overflowY",
        "scrollHeight",
        "clientHeight",
        "offsetWidth",
        "clientWidth",
        "border-left-width",
        "border-right-width"
      ]
    ];
    axes.forEach(([overflow, extent, client, offset, crossClient, start, end]) => {
      if (readDOMProperty(style, overflow) !== "auto")
        return;
      if (readDOMProperty(source, extent) <= readDOMProperty(source, client))
        return;
      const occupied = readDOMProperty(source, offset) - readDOMProperty(source, crossClient) - Math.ceil(border(start) + border(end));
      if (occupied > 0)
        writeDOMProperty(style, overflow, "scroll");
    });
  }
  async function cloneScrollbarStyles(source, clone, options, selected, isDocumentViewport = false) {
    var _a;
    const style = readDOMProperty(clone, "style");
    if (!style || (selected === null || selected === void 0 ? void 0 : selected.length) === 0 || !["auto", "scroll"].some((value2) => readDOMProperty(style, "overflowX") === value2 || readDOMProperty(style, "overflowY") === value2) || readDOMProperty(style, "scrollbarWidth") === "none")
      return;
    const view = readDOMProperty(readDOMProperty(source, "ownerDocument"), "defaultView") || window;
    const supports = readDOMMethod(readDOMProperty(view, "CSS"), "supports");
    if (!supports("selector(::-webkit-scrollbar)"))
      return;
    if (readDOMProperty(style, "scrollbarWidth") && readDOMProperty(style, "scrollbarWidth") !== "auto" || readDOMProperty(style, "scrollbarColor") && readDOMProperty(style, "scrollbarColor") !== "auto")
      return;
    if (!selected && !options.onClone && !options.onCloneNode && !((_a = options.plugins) === null || _a === void 0 ? void 0 : _a.some((plugin) => plugin.transformClone)) && !Object.keys(options.style || {}).length && supports("-webkit-touch-callout", "none") && supports("scrollbar-width", "none") && isUnpaintedCompositedScrollbar(source, style, view, isDocumentViewport)) {
      writeDOMProperty(style, "scrollbarWidth", "none");
      return;
    }
    const rules = [];
    const id = uuid();
    const cache = scrollbarCache(options);
    let authoredRules;
    try {
      authoredRules = await scrollbarRules(source, clone, id, options, cache, selected);
    } finally {
      if (!getTask(options))
        cache.release();
    }
    if (authoredRules)
      rules.push(authoredRules);
    else
      parts.forEach((part) => {
        const computed = readDOMMethod(view, "getComputedStyle")(source, `::-webkit-${part}`);
        const painted = readDOMProperty(computed, "backgroundImage") !== "none" || !["rgba(0, 0, 0, 0)", "transparent", ""].includes(readDOMProperty(computed, "backgroundColor")) || readDOMProperty(computed, "boxShadow") !== "none" || [
          readDOMProperty(computed, "width"),
          readDOMProperty(computed, "height")
        ].some((value2) => value2 && value2 !== "auto") || readDOMProperty(computed, "display") === "none" || ["top", "right", "bottom", "left"].some((side) => parseFloat(readDOMMethod(computed, "getPropertyValue")(`border-${side}-width`)) > 0);
        if (!readDOMProperty(computed, "length") || !painted)
          return;
        const names = getStyleProperties(computed, selected).filter((name) => {
          const value2 = readDOMMethod(computed, "getPropertyValue")(name);
          return name === "width" || name === "height" ? value2 !== "auto" : name === "background-color" ? !["transparent", "rgba(0, 0, 0, 0)"].includes(value2) : name === "background-image" || name === "box-shadow" ? value2 !== "none" : name === "display" && value2 === "none";
        });
        const text = names.filter((name) => !selected || selected.includes(name)).map((name) => `${name}:${readDOMMethod(computed, "getPropertyValue")(name)};`).join("");
        if (!text)
          return;
        rules.push(`:where(.${id})::-webkit-${part}{${text}}`);
      });
    if (!rules.length)
      return;
    readDOMMethod(readDOMProperty(clone, "classList"), "add")(id);
    const task = getTask(options);
    if (task) {
      let insetScrollbarShadow = false;
      if (supportsScrollbarReadback() && (!selected || selected.includes("box-shadow"))) {
        try {
          const computed = readDOMMethod(view, "getComputedStyle");
          const track = computed(source, "::-webkit-scrollbar-track");
          insetScrollbarShadow = /\binset\b/.test(readDOMProperty(track, "boxShadow")) && readDOMProperty(computed(source, "::-webkit-scrollbar"), "display") !== "none";
        } catch (_b) {
        }
      }
      task.addClonedStyle(rules.join("\n"), `.${id}`, insetScrollbarShadow);
    } else {
      const sheet = readDOMMethod(readDOMProperty(clone, "ownerDocument"), "createElement")("style");
      writeDOMProperty(sheet, "textContent", rules.join("\n"));
      readDOMMethod(clone, "append")(sheet);
    }
    return id;
  }
  var stylesheetCaches = /* @__PURE__ */ new WeakMap();
  var stylesheetRoots = /* @__PURE__ */ new WeakMap();
  function scrollbarCache(options) {
    const task = getTask(options);
    const existing = task && stylesheetCaches.get(task);
    if (existing)
      return existing;
    const signal = (task === null || task === void 0 ? void 0 : task.context.signal) || options.signal || new AbortController().signal;
    const cache = {
      signal,
      closed: false,
      remote: /* @__PURE__ */ new Map(),
      decoded: /* @__PURE__ */ new Map(),
      parsed: /* @__PURE__ */ new Map(),
      warned: /* @__PURE__ */ new Set(),
      release: () => {
        cache.closed = true;
        cache.remote.clear();
        cache.decoded.clear();
        cache.parsed.clear();
        cache.warned.clear();
        signal.removeEventListener("abort", cache.release);
        if (task && stylesheetCaches.get(task) === cache)
          stylesheetCaches.delete(task);
      }
    };
    signal.addEventListener("abort", cache.release, { once: true });
    if (task)
      stylesheetCaches.set(task, cache);
    return cache;
  }
  function beginScrollbarStyleScope(options) {
    const task = getTask(options);
    if (!task)
      return () => {
      };
    stylesheetRoots.set(task, (stylesheetRoots.get(task) || 0) + 1);
    return () => {
      var _a;
      const remaining = (stylesheetRoots.get(task) || 1) - 1;
      if (remaining > 0)
        stylesheetRoots.set(task, remaining);
      else {
        stylesheetRoots.delete(task);
        (_a = stylesheetCaches.get(task)) === null || _a === void 0 ? void 0 : _a.release();
      }
    };
  }
  function checkStylesheetCache(cache) {
    if (cache.signal.aborted)
      throw cache.signal.reason;
    if (cache.closed)
      throw new Error("Scrollbar stylesheet snapshot was released");
  }
  function takeSheetSnapshot(sheet, base, encoding, active = /* @__PURE__ */ new Set(), live = true) {
    const href = readDOMProperty(sheet, "href");
    const value2 = {
      href,
      base: href || base,
      encoding,
      media: readDOMProperty(readDOMProperty(sheet, "media"), "mediaText"),
      disabled: readDOMProperty(sheet, "disabled")
    };
    if (active.has(sheet))
      return Object.assign(Object.assign({}, value2), { rules: [] });
    active.add(sheet);
    try {
      value2.rules = takeRulesSnapshot(readDOMProperty(sheet, "cssRules"), value2.base, encoding, active, live);
    } catch (error) {
      value2.unreadable = error instanceof Error ? error.message : String(error);
    } finally {
      active.delete(sheet);
    }
    return value2;
  }
  function takeRulesSnapshot(rules, base, encoding, active, live) {
    return copyDOMCollection(rules).map((rule) => {
      const type = readDOMProperty(rule, "type");
      if (type === CSSRule.STYLE_RULE) {
        const styleRule = rule;
        const style = readDOMProperty(styleRule, "style");
        return {
          kind: "style",
          selector: readDOMProperty(styleRule, "selectorText"),
          declarations: takeDeclarations(style),
          rules: readDOMProperty(styleRule, "cssRules") ? takeRulesSnapshot(readDOMProperty(styleRule, "cssRules"), base, encoding, active, live) : []
        };
      }
      if (type === CSSRule.IMPORT_RULE) {
        const imported = rule;
        const child = live ? readDOMProperty(imported, "styleSheet") : void 0;
        return {
          kind: "import",
          href: readDOMProperty(imported, "href"),
          layer: readDOMProperty(imported, "layerName"),
          supports: readDOMProperty(imported, "supportsText"),
          media: readDOMProperty(readDOMProperty(imported, "media"), "mediaText"),
          sheet: child ? takeSheetSnapshot(child, base, encoding, active, true) : void 0
        };
      }
      if (type === 0 && hasDOMProperty("style", rule))
        return {
          kind: "declarations",
          declarations: takeDeclarations(readDOMProperty(rule, "style"))
        };
      const text = readDOMProperty(rule, "cssText");
      if (hasDOMProperty("cssRules", rule)) {
        return {
          kind: "group",
          head: text.slice(0, text.indexOf("{")),
          condition: type === CSSRule.MEDIA_RULE ? "media" : type === CSSRule.SUPPORTS_RULE ? "supports" : void 0,
          text: type === CSSRule.MEDIA_RULE ? readDOMProperty(rule, "conditionText") : type === CSSRule.SUPPORTS_RULE ? readDOMProperty(rule, "conditionText") : void 0,
          rules: takeRulesSnapshot(readDOMProperty(rule, "cssRules"), base, encoding, active, live)
        };
      }
      return { kind: "text", text };
    });
  }
  function takeDeclarations(style) {
    return copyDOMCollection(style).map((name) => ({
      name,
      value: readDOMMethod(style, "getPropertyValue")(name),
      priority: readDOMMethod(style, "getPropertyPriority")(name)
    }));
  }
  function hasRelativeStyleURL(value2) {
    let relative = false;
    rewriteSVGStyleURLs(value2, (url) => {
      if (!url.startsWith("#")) {
        try {
          new URL(url);
        } catch (_a) {
          relative = true;
        }
      }
      return void 0;
    });
    return relative;
  }
  function remoteStylesheet(url, loader, cache) {
    let pending2 = cache.remote.get(url);
    if (!pending2) {
      pending2 = (async () => {
        const blob = await loader.load(url, "stylesheet");
        checkStylesheetCache(cache);
        return { blob, base: loader.responseURL(url, "stylesheet") };
      })();
      cache.remote.set(url, pending2);
    }
    return pending2;
  }
  function decodedStylesheet(url, encoding, loader, cache) {
    const key = JSON.stringify([url, encoding]);
    let pending2 = cache.decoded.get(key);
    if (!pending2) {
      pending2 = (async () => {
        const { blob, base } = await remoteStylesheet(url, loader, cache);
        const decoded = await decodeStylesheet(blob, encoding, cache.signal);
        checkStylesheetCache(cache);
        return Object.assign(Object.assign({}, decoded), { base });
      })();
      cache.decoded.set(key, pending2);
    }
    return pending2;
  }
  async function decodeStylesheet(blob, encoding, signal) {
    if (signal.aborted)
      throw signal.reason;
    let onAbort = () => {
    };
    const aborted = new Promise((_resolve, reject2) => {
      onAbort = () => reject2(signal.reason);
      signal.addEventListener("abort", onAbort, { once: true });
    });
    try {
      return await Promise.race([decodeCSS(blob, blob.type, encoding), aborted]);
    } finally {
      signal.removeEventListener("abort", onAbort);
    }
  }
  async function parseRemoteStylesheet(url, encoding, ownedDocument, loader, cache) {
    const key = JSON.stringify([url, encoding]);
    let pending2 = cache.parsed.get(key);
    if (!pending2) {
      pending2 = (async () => {
        const decoded = await decodedStylesheet(url, encoding, loader, cache);
        const parserDocument = readDOMMethod(readDOMProperty(ownedDocument, "implementation"), "createHTMLDocument")();
        const parser = readDOMMethod(parserDocument, "createElement")("style");
        writeDOMProperty(parser, "textContent", decoded.text);
        readDOMMethod(readDOMProperty(parserDocument, "head"), "append")(parser);
        try {
          const sheet = readDOMProperty(parser, "sheet");
          if (!sheet)
            throw new Error("Stylesheet parser did not create a CSS sheet");
          return takeSheetSnapshot(sheet, decoded.base, decoded.encoding, /* @__PURE__ */ new Set(), false);
        } finally {
          readDOMMethod(parser, "remove")();
        }
      })();
      cache.parsed.set(key, pending2);
    }
    return pending2;
  }
  async function scrollbarRules(source, clone, id, options, cache, selected) {
    const root = readDOMMethod(source, "getRootNode")();
    const document2 = readDOMProperty(source, "ownerDocument");
    const sheets = root === document2 ? copyDOMCollection(readDOMProperty(document2, "styleSheets")) : copyDOMCollection(readDOMMethod(root, "querySelectorAll")("style,link")).map((node) => readDOMProperty(node, "sheet")).filter((sheet) => !!sheet);
    sheets.push(...copyDOMCollection(readDOMProperty(root, "adoptedStyleSheets") || []));
    const base = readDOMProperty(source, "baseURI");
    const encoding = readDOMProperty(document2, "characterSet");
    const snapshots = sheets.map((sheet) => takeSheetSnapshot(sheet, base, encoding));
    const ownedDocument = readDOMProperty(clone, "ownerDocument");
    const view = readDOMProperty(document2, "defaultView") || window;
    const loader = getResourceLoader(options);
    const active = /* @__PURE__ */ new Set();
    let matched = false;
    const report = (url, error) => {
      checkStylesheetCache(cache);
      if (error instanceof ResourceResolverError)
        throw error;
      if (cache.warned.has(url))
        return;
      cache.warned.add(url);
      loader.reportFailure(url, "stylesheet", error, "omit", {
        prefix: "Native scrollbar stylesheet could not be fully read: "
      });
    };
    const mediaMatches = (media) => !media || readDOMProperty(readDOMMethod(view, "matchMedia")(media), "matches");
    const supports = (condition) => readDOMMethod(readDOMProperty(view, "CSS"), "supports")(condition) || readDOMMethod(readDOMProperty(view, "CSS"), "supports")(`(${condition})`);
    const selectorsFor = (text) => splitCssList(text).flatMap((selector3) => {
      const marker = scrollbarMarker(selector3);
      if (!marker)
        return [];
      let prefix = selector3.slice(0, marker.offset) || "*";
      if (/\s$|[>+~]$/.test(prefix))
        prefix += "*";
      try {
        if (!readDOMMethod(source, "matches")(prefix))
          return [];
      } catch (_a) {
        return [];
      }
      return [
        `:is(:where(.${id}),${prefix}:not(*))${selector3.slice(marker.offset)}`
      ];
    });
    const needsFinalBase = (rules, parent = "") => rules.some((rule) => {
      var _a;
      if (rule.kind === "style") {
        const selector3 = parent ? resolveNestedSelector(rule.selector, parent) : rule.selector;
        return selectorsFor(selector3).length > 0 && rule.declarations.some(({ value: value2 }) => hasRelativeStyleURL(value2)) || needsFinalBase(rule.rules, selector3);
      }
      if (rule.kind === "declarations")
        return selectorsFor(parent).length > 0 && rule.declarations.some(({ value: value2 }) => hasRelativeStyleURL(value2));
      if (rule.kind === "group") {
        if (rule.condition === "media" && !mediaMatches(rule.text || ""))
          return false;
        if (rule.condition === "supports" && !supports(rule.text || ""))
          return false;
        return needsFinalBase(rule.rules, parent);
      }
      if (rule.kind !== "import" || rule.supports && !supports(rule.supports) || !mediaMatches(rule.media))
        return false;
      if ((_a = rule.sheet) === null || _a === void 0 ? void 0 : _a.href)
        return false;
      try {
        new URL(rule.href);
        return false;
      } catch (_b) {
        return true;
      }
    });
    const needsEncoding = (rules) => rules.some((rule) => {
      var _a, _b;
      if (rule.kind === "style")
        return needsEncoding(rule.rules);
      if (rule.kind === "group") {
        if (rule.condition === "media" && !mediaMatches(rule.text || ""))
          return false;
        if (rule.condition === "supports" && !supports(rule.text || ""))
          return false;
        return needsEncoding(rule.rules);
      }
      if (rule.kind !== "import" || rule.supports && !supports(rule.supports) || !mediaMatches(rule.media) || ((_a = rule.sheet) === null || _a === void 0 ? void 0 : _a.disabled) || rule.sheet && !mediaMatches(rule.sheet.media))
        return false;
      return !((_b = rule.sheet) === null || _b === void 0 ? void 0 : _b.rules) || needsEncoding(rule.sheet.rules);
    });
    const visit = async (rules, ruleBase, charset, parent = "") => {
      const values2 = [];
      for (let index = 0; index < rules.length; index++) {
        checkStylesheetCache(cache);
        const rule = rules[index];
        if (rule.kind === "style" || rule.kind === "declarations") {
          const selector3 = rule.kind === "declarations" ? parent : parent ? resolveNestedSelector(rule.selector, parent) : rule.selector;
          const selectors = selectorsFor(selector3);
          const declarations = rule.declarations.filter(({ name }) => !selected || selected.includes(name)).map(({ name, value: value2, priority }) => {
            const resolved = rewriteSVGStyleURLs(value2, (url) => {
              if (url.startsWith("#"))
                return void 0;
              try {
                return new URL(url, ruleBase).href;
              } catch (_a) {
                return void 0;
              }
            });
            return `${name}:${resolved}${priority ? "!" + priority : ""};`;
          }).join("");
          if (selectors.length && declarations) {
            matched = true;
            values2.push(`${selectors.join(",")}{${declarations}}`);
          }
          if (rule.kind === "style" && rule.rules.length) {
            const css = await visit(rule.rules, ruleBase, charset, selector3);
            if (css)
              values2.push(css);
          }
        } else if (rule.kind === "import") {
          if (rule.supports && !supports(rule.supports) || !mediaMatches(rule.media))
            continue;
          let href;
          try {
            href = new URL(rule.href, ruleBase).href;
          } catch (error) {
            report(rule.href, error);
            continue;
          }
          const sheet = rule.sheet || {
            href,
            base: href,
            encoding: charset,
            media: "",
            disabled: false
          };
          const css = await visitSheet(sheet, charset);
          values2.push(rule.layer != null ? `@layer ${rule.layer}{${css}}` : css);
        } else if (rule.kind === "group") {
          if (rule.condition === "media" && !mediaMatches(rule.text || ""))
            continue;
          if (rule.condition === "supports" && !supports(rule.text || ""))
            continue;
          const css = await visit(rule.rules, ruleBase, charset, parent);
          if (css)
            values2.push(rule.condition ? css : `${rule.head}{${css}}`);
        } else if (rule.text.startsWith("@layer "))
          values2.push(rule.text);
      }
      return values2.join("\n");
    };
    const visitSheet = async (snapshot, inheritedEncoding = snapshot.encoding) => {
      if (snapshot.disabled || !mediaMatches(snapshot.media))
        return "";
      if (snapshot.href && active.has(snapshot.href))
        return "";
      let sheet = Object.assign(Object.assign({}, snapshot), { encoding: inheritedEncoding });
      try {
        if (!sheet.rules) {
          if (!sheet.href)
            throw new Error(sheet.unreadable || "Unreadable native stylesheet has no resource URL");
          sheet = await parseRemoteStylesheet(sheet.href, sheet.encoding, ownedDocument, loader, cache);
        } else if (sheet.href && needsEncoding(sheet.rules)) {
          const response = await decodedStylesheet(sheet.href, inheritedEncoding, loader, cache);
          sheet = Object.assign(Object.assign({}, sheet), { base: response.base, encoding: response.encoding });
        } else if (sheet.href && needsFinalBase(sheet.rules)) {
          const response = await remoteStylesheet(sheet.href, loader, cache);
          sheet = Object.assign(Object.assign({}, sheet), { base: response.base });
        }
      } catch (error) {
        report(snapshot.href || snapshot.base, error);
        return "";
      }
      checkStylesheetCache(cache);
      if (active.has(sheet.base))
        return "";
      active.add(sheet.base);
      try {
        return await visit(sheet.rules || [], sheet.base, sheet.encoding);
      } finally {
        active.delete(sheet.base);
      }
    };
    const result = [];
    for (let index = 0; index < snapshots.length; index++) {
      result.push(await visitSheet(snapshots[index]));
    }
    return matched ? result.join("\n") : "";
  }
  function scrollbarMarker(selector3) {
    let quote = "", bracket = 0, escaped = false;
    for (let offset = 0; offset < selector3.length; offset++) {
      const char = selector3[offset];
      if (escaped) {
        escaped = false;
        continue;
      }
      if (char === String.fromCharCode(92)) {
        escaped = true;
        continue;
      }
      if (quote) {
        if (char === quote)
          quote = "";
        continue;
      }
      if (char === '"' || char === "'") {
        quote = char;
        continue;
      }
      if (char === "[")
        bracket++;
      if (char === "]")
        bracket--;
      if (bracket || !selector3.startsWith("::-webkit-", offset))
        continue;
      const part = parts.find((name) => {
        const end = offset + "::-webkit-".length + name.length;
        return selector3.startsWith(name, offset + "::-webkit-".length) && (end === selector3.length || selector3[end] === ":");
      });
      if (part)
        return { offset, part };
    }
    return void 0;
  }

  // node_modules/html-to-image/es/clone-node.js
  function createCloneDocument(source) {
    const copy = readDOMMethod(readDOMProperty(source, "implementation"), "createHTMLDocument")();
    const base = Reflect.apply(readDOMProperty(copy, "createElement"), copy, ["base"]);
    writeDOMProperty(base, "href", readDOMProperty(source, "baseURI"));
    readDOMMethod(readDOMProperty(copy, "head"), "append")(base);
    return copy;
  }
  async function cloneCanvasElement(canvas, options) {
    const dataURL = readDOMMethod(canvas, "toDataURL")();
    if (dataURL === "data:,") {
      return readDOMMethod(canvas, "cloneNode")(false);
    }
    return createImage(dataURL, options);
  }
  async function cloneVideoElement(video, options) {
    var _a;
    const poster = readDOMProperty(video, "poster");
    const currentSrc = readDOMProperty(video, "currentSrc");
    const ready = readDOMProperty(video, "readyState");
    const width = readDOMProperty(video, "videoWidth");
    const height = readDOMProperty(video, "videoHeight");
    const hasCurrentData = ready >= readDOMProperty(video, "HAVE_CURRENT_DATA");
    if (!poster && (ready === readDOMProperty(video, "HAVE_NOTHING") || currentSrc && hasCurrentData && width === 0 && height === 0)) {
      const empty = readDOMMethod(document, "createElement")("canvas");
      return createImage(readDOMMethod(empty, "toDataURL")(), options);
    }
    if (currentSrc || readDOMProperty(video, "srcObject") && hasCurrentData && width > 0 && height > 0 && (!poster || !readDOMProperty(video, "paused") || readDOMProperty(readDOMProperty(video, "played"), "length") > 0)) {
      const encodeFrame = (frame, readFrequently = false) => {
        const canvas = readDOMMethod(document, "createElement")("canvas");
        const context = readDOMMethod(canvas, "getContext");
        const ctx = readFrequently ? context("2d", { willReadFrequently: true }) : context("2d");
        if (readFrequently && !ctx)
          return "";
        writeDOMProperty(canvas, "width", width);
        writeDOMProperty(canvas, "height", height);
        ctx === null || ctx === void 0 ? void 0 : ctx.drawImage(frame, 0, 0, width, height);
        return readDOMMethod(canvas, "toDataURL")();
      };
      const dataURL2 = (_a = freezeVideoRaster(video, options, encodeFrame)) !== null && _a !== void 0 ? _a : encodeFrame(video);
      return createImage(dataURL2, options);
    }
    const contentType = getMimeType(poster);
    const dataURL = await resourceToDataURL(poster, contentType, options, "image", "reject");
    try {
      return await createImage(dataURL, options);
    } catch (error) {
      if (dataURL)
        getResourceLoader(options).reportFailure(poster, "image", error, "reject", {
          reason: "decode"
        });
      throw error;
    }
  }
  async function cloneIFrameElement(iframe, options, targetDocument, resolveSymbols) {
    let sourceBody = null;
    try {
      sourceBody = readOptionalDOMProperty(readDOMProperty(iframe, "contentDocument"), "body") || null;
    } catch (_a) {
    }
    if (sourceBody) {
      const body = await cloneNode(sourceBody, options, true, resolveSymbols, targetDocument);
      const viewport = readDOMMethod(targetDocument, "createElement")("div");
      readDOMMethod(viewport, "appendChild")(body);
      return viewport;
    }
    return readDOMMethod(targetDocument, "importNode")(iframe, false);
  }
  async function cloneSingleNode(node, options, targetDocument, resolveSymbols, isRoot) {
    if (isInstanceOfElement(node, HTMLCanvasElement)) {
      return readDOMMethod(targetDocument, "adoptNode")(await cloneCanvasElement(node, options));
    }
    if (isInstanceOfElement(node, HTMLVideoElement)) {
      return readDOMMethod(targetDocument, "adoptNode")(await cloneVideoElement(node, options));
    }
    if (isInstanceOfElement(node, HTMLIFrameElement)) {
      return cloneIFrameElement(node, options, targetDocument, resolveSymbols);
    }
    const copy = readDOMMethod(targetDocument, "importNode")(node, false);
    if (isInstanceOfElement(node, HTMLImageElement)) {
      const image = copy;
      if (readDOMMethod(node, "getAttribute")("src"))
        writeDOMProperty(image, "src", readDOMProperty(node, "src"));
      rememberResponsiveImage(node, image, options, isRoot);
    } else if (isInstanceOfElement(node, SVGImageElement)) {
      const href = getSVGReference(node);
      if (href) {
        try {
          readDOMMethod(copy, "setAttribute")("href", new URL(href, readDOMProperty(node, "baseURI")).href);
          readDOMMethod(copy, "removeAttributeNS")("http://www.w3.org/1999/xlink", "href");
        } catch (_a) {
        }
      }
    }
    return copy;
  }
  var isSlotElement = (node) => readDOMProperty(node, "tagName") != null && readDOMProperty(node, "tagName").toUpperCase() === "SLOT";
  var svgNamespace2 = "http://www.w3.org/2000/svg";
  async function cloneChildren(nativeNode, clonedNode, options, targetDocument, resolveSymbols, rootLayout, preserveInstancePaint) {
    var _a;
    let children;
    if (isSlotElement(nativeNode) && readDOMProperty(nativeNode, "assignedNodes")) {
      const assigned = readDOMMethod(nativeNode, "assignedNodes")();
      children = toArray(assigned.length ? assigned : readDOMProperty(nativeNode, "childNodes"));
    } else if (isInstanceOfElement(nativeNode, HTMLIFrameElement)) {
      return clonedNode;
    } else {
      children = toArray(readDOMProperty((_a = readDOMProperty(nativeNode, "shadowRoot")) !== null && _a !== void 0 ? _a : nativeNode, "childNodes"));
    }
    if (children.length === 0 || isInstanceOfElement(nativeNode, HTMLVideoElement)) {
      return clonedNode;
    }
    const pathStyles = children.length > 1 && readDOMProperty(nativeNode, "namespaceURI") === svgNamespace2 ? { parent: nativeNode, consecutiveMisses: 0 } : void 0;
    const svgStyles = pathStyles || preserveInstancePaint ? { pathStyles, preserveInstancePaint } : void 0;
    await children.reduce((deferred, child) => deferred.then(() => cloneNode(child, options, false, resolveSymbols, targetDocument, rootLayout, svgStyles)).then((clonedChild) => {
      if (clonedChild) {
        readDOMMethod(clonedNode, "appendChild")(clonedChild);
      }
    }), Promise.resolve());
    return clonedNode;
  }
  function computedStyle(node) {
    return readDOMMethod(readDOMProperty(readDOMProperty(node, "ownerDocument"), "defaultView") || window, "getComputedStyle")(node);
  }
  function cloneCSSStyle(nativeNode, clonedNode, options, selected, isRoot, prepared) {
    var _a, _b, _c;
    const targetStyle = readDOMProperty(clonedNode, "style");
    if (!targetStyle) {
      return;
    }
    const sourceStyle = (_a = prepared === null || prepared === void 0 ? void 0 : prepared.style) !== null && _a !== void 0 ? _a : computedStyle(nativeNode);
    const declarations = prepared === null || prepared === void 0 ? void 0 : prepared.declarations;
    const task = getTask(options);
    const priority = prepareInlineStylePriority(Reflect.apply(Element.prototype.getAttribute, nativeNode, ["style"]), readDOMProperty(clonedNode, "ownerDocument"));
    try {
      if (readDOMProperty(sourceStyle, "cssText") && selected == null) {
        writeDOMProperty(targetStyle, "cssText", readDOMProperty(sourceStyle, "cssText"));
        writeDOMProperty(targetStyle, "transformOrigin", readDOMProperty(sourceStyle, "transformOrigin"));
        if (priority)
          copyDOMCollection(targetStyle).forEach((name) => recordCopiedInlineStyle(priority, name, readDOMMethod(targetStyle, "getPropertyValue")(name)));
      } else {
        let inheritedStyle;
        const parent = isRoot ? null : getStyleParent(nativeNode);
        const getValue = readDOMMethod(sourceStyle, "getPropertyValue");
        const setProperty = readDOMMethod(targetStyle, "setProperty");
        const properties2 = (_b = declarations === null || declarations === void 0 ? void 0 : declarations.properties) !== null && _b !== void 0 ? _b : getStyleProperties(sourceStyle, selected);
        properties2.forEach((name, index) => {
          var _a2;
          let value2 = (_a2 = declarations === null || declarations === void 0 ? void 0 : declarations.values[index]) !== null && _a2 !== void 0 ? _a2 : getValue(name);
          if (selected == null && parent && name.startsWith("--") && !(priority && hasInlinePriority(priority, name))) {
            if (task) {
              if (value2 === task.getInheritedStyleValue(parent, name))
                return;
            } else {
              inheritedStyle || (inheritedStyle = readDOMMethod(readDOMProperty(readDOMProperty(nativeNode, "ownerDocument"), "defaultView") || window, "getComputedStyle")(parent));
              if (value2 === readDOMMethod(inheritedStyle, "getPropertyValue")(name))
                return;
            }
          }
          if (name === "display" && value2 === "inline" && isInstanceOfElement(nativeNode, HTMLIFrameElement)) {
            value2 = "block";
          }
          if (name === "d" && readDOMMethod(clonedNode, "getAttribute")("d")) {
            value2 = `path(${readDOMMethod(clonedNode, "getAttribute")("d")})`;
          }
          if (name === "background-size" && (task === null || task === void 0 ? void 0 : task.naturalSecondLayers) && /^\d+px \d+px, auto(?: auto)?$/.test(value2)) {
            task.naturalSecondLayers.add(clonedNode);
          }
          setProperty(name, value2);
          if (priority)
            recordCopiedInlineStyle(priority, name, value2);
        });
      }
      if (priority)
        restoreCopiedInlinePriority(priority, targetStyle);
    } finally {
      if (priority)
        clearInlineStylePriority(priority);
    }
    if (task && (selected == null || task.textStroke.ancestors.has(nativeNode)))
      restoreLegacyTextStroke(nativeNode, targetStyle, task.textStroke);
    if (task && selected == null && isInstanceOfElement(nativeNode, HTMLProgressElement)) {
      (_c = task.progressAuthorStyles) !== null && _c !== void 0 ? _c : task.progressAuthorStyles = /* @__PURE__ */ new WeakMap();
      restoreNativeProgressAppearance(nativeNode, targetStyle, task.progressAuthorStyles);
    }
    cloneFragmentedBlockSize(nativeNode, clonedNode, sourceStyle, selected, isRoot);
    return sourceStyle;
  }
  function cloneSiblingPathStyle(nativeNode, clonedNode, options, cache) {
    var _a;
    if (cache.consecutiveMisses >= 3)
      return void 0;
    if (readDOMProperty(clonedNode, "namespaceURI") !== svgNamespace2 || readDOMProperty(clonedNode, "localName") !== "path" || readDOMProperty(clonedNode, "prefix") !== null || readDOMProperty(nativeNode, "firstChild") || getStyleParent(nativeNode) !== cache.parent || readDOMMethod(clonedNode, "hasAttribute")("style") || !/^\s*[mM]/.test((_a = readDOMMethod(clonedNode, "getAttribute")("d")) !== null && _a !== void 0 ? _a : ""))
      return void 0;
    const style = computedStyle(nativeNode);
    if (readDOMProperty(style, "cssText"))
      return void 0;
    const get2 = readDOMMethod(style, "getPropertyValue");
    const owner = readDOMProperty(nativeNode, "ownerDocument");
    const standard = cache.standardProperties;
    const properties2 = (standard === null || standard === void 0 ? void 0 : standard.owner) === owner && standard.names.length === readDOMProperty(style, "length") ? standard.names : getStyleProperties(style);
    if ((standard === null || standard === void 0 ? void 0 : standard.owner) !== owner && properties2.length && properties2.every((name) => !name.startsWith("--"))) {
      cache.standardProperties = { owner, names: properties2 };
    }
    const declarations = {
      properties: properties2,
      values: properties2.map((name) => name === "d" ? "" : get2(name))
    };
    const attributes = copyDOMCollection(readDOMProperty(clonedNode, "attributes"));
    const previous = cache.last;
    if (previous && attributes.length === previous.attributes.length && attributes.every((attribute, index) => readDOMProperty(attribute, "namespaceURI") === previous.attributes[index][0] && readDOMProperty(attribute, "name") === previous.attributes[index][1]) && properties2.length === previous.declarations.properties.length && properties2.every((name, index) => name === previous.declarations.properties[index] && declarations.values[index] === previous.declarations.values[index])) {
      cache.consecutiveMisses = 0;
      const copy = readDOMMethod(previous.template, "cloneNode")(false);
      const setAttribute = readDOMMethod(copy, "setAttributeNodeNS");
      attributes.forEach((attribute) => setAttribute(readDOMMethod(attribute, "cloneNode")(false)));
      return { copy, style };
    }
    if (previous)
      cache.consecutiveMisses += 1;
    if (cache.consecutiveMisses >= 3) {
      cache.last = void 0;
      return void 0;
    }
    cloneCSSStyle(nativeNode, clonedNode, options, void 0, false, {
      style,
      declarations
    });
    cache.last = readDOMMethod(readDOMProperty(clonedNode, "style"), "getPropertyValue")("d") ? void 0 : {
      attributes: attributes.map((attribute) => [
        readDOMProperty(attribute, "namespaceURI"),
        readDOMProperty(attribute, "name")
      ]),
      declarations,
      template: readDOMMethod(clonedNode, "cloneNode")(false)
    };
    return { copy: clonedNode, style };
  }
  function restoreScrollbarBox(nativeNode, clonedNode, sourceStyle, selected) {
    const targetStyle = readDOMProperty(clonedNode, "style");
    if (readDOMProperty(sourceStyle, "boxSizing") === "content-box" && ["auto", "scroll", "hidden"].some((value2) => readDOMProperty(sourceStyle, "overflowX") === value2 || readDOMProperty(sourceStyle, "overflowY") === value2)) {
      const px = (name) => parseFloat(readDOMMethod(sourceStyle, "getPropertyValue")(name)) || 0;
      const restore = (dimension, offset, start, end) => {
        const horizontal = readDOMProperty(sourceStyle, "writingMode") === "horizontal-tb";
        const logical = dimension === "width" ? horizontal ? "inline-size" : "block-size" : horizontal ? "block-size" : "inline-size";
        if (selected && !selected.includes(dimension) && !selected.includes(logical))
          return;
        const axis = dimension === "width" ? "overflow-y" : "overflow-x";
        const targetOverflow = readDOMMethod(targetStyle, "getPropertyValue")(axis) || readDOMMethod(targetStyle, "getPropertyValue")(logical === "inline-size" ? "overflow-block" : "overflow-inline");
        const keepsStableGutter = targetOverflow === "hidden" && logical === "inline-size" && readDOMMethod(sourceStyle, "getPropertyValue")("scrollbar-gutter").includes("stable");
        if (targetOverflow !== readDOMMethod(sourceStyle, "getPropertyValue")(axis) && !keepsStableGutter)
          return;
        const used = parseFloat(readDOMMethod(sourceStyle, "getPropertyValue")(dimension));
        if (!Number.isFinite(used) || !Number.isFinite(offset))
          return;
        const edges = px(`padding-${start}`) + px(`padding-${end}`) + px(`border-${start}-width`) + px(`border-${end}-width`);
        const gutter = offset - Math.round(used + edges);
        if (gutter <= 0)
          return;
        const property3 = selected && !selected.includes(dimension) ? logical : dimension;
        readDOMMethod(targetStyle, "removeProperty")(property3);
        readDOMMethod(targetStyle, "setProperty")(property3, `${used + gutter}px`);
      };
      restore("width", readDOMProperty(nativeNode, "offsetWidth"), "left", "right");
      restore("height", readDOMProperty(nativeNode, "offsetHeight"), "top", "bottom");
    }
  }
  function cloneInputValue(nativeNode, clonedNode) {
    if (isInstanceOfElement(nativeNode, HTMLTextAreaElement)) {
      writeDOMProperty(clonedNode, "textContent", readDOMProperty(nativeNode, "value"));
    }
    if (isInstanceOfElement(nativeNode, HTMLInputElement)) {
      readDOMMethod(clonedNode, "setAttribute")("value", readDOMProperty(nativeNode, "value"));
    }
  }
  function cloneOptionSelection(nativeNode, clonedNode) {
    if (isInstanceOfElement(nativeNode, HTMLOptionElement)) {
      if (readDOMProperty(nativeNode, "selected")) {
        readDOMMethod(clonedNode, "setAttribute")("selected", "");
      } else {
        readDOMMethod(clonedNode, "removeAttribute")("selected");
      }
    }
  }
  function normalizeClipPathURLs(value2, sourceDocument) {
    return value2.replace(/url\(\s*(?:(["'])(.*?)\1|([^'"\s)]+))\s*\)/gi, (original, _quote, quoted, bare) => {
      const reference = quoted !== null && quoted !== void 0 ? quoted : bare;
      if (!reference || reference.startsWith("#"))
        return original;
      try {
        const target = new URL(reference, readDOMProperty(sourceDocument, "baseURI"));
        if (!target.hash)
          return original;
        const source = new URL(readDOMProperty(sourceDocument, "URL"));
        source.hash = "";
        const fragment = target.hash;
        target.hash = "";
        return target.href === source.href ? `url(${fragment})` : original;
      } catch (_a) {
        return original;
      }
    });
  }
  function cloneClipPathReferences(nativeNode, clonedNode) {
    var _a;
    const sourceDocument = readDOMProperty(nativeNode, "ownerDocument");
    const attribute = readDOMMethod(clonedNode, "getAttribute")("clip-path");
    if (attribute && /url\(/i.test(attribute)) {
      const normalized = normalizeClipPathURLs(attribute, sourceDocument);
      if (normalized !== attribute)
        readDOMMethod(clonedNode, "setAttribute")("clip-path", normalized);
    }
    const style = readDOMProperty(clonedNode, "style");
    const value2 = (_a = readOptionalDOMMethod(style, "getPropertyValue")) === null || _a === void 0 ? void 0 : _a("clip-path");
    if (value2 === null || value2 === void 0 ? void 0 : value2.includes("url(")) {
      const normalized = normalizeClipPathURLs(value2, sourceDocument);
      if (normalized !== value2) {
        readDOMMethod(style, "setProperty")("clip-path", normalized, readDOMMethod(style, "getPropertyPriority")("clip-path"));
      }
    }
  }
  async function decorate(nativeNode, clonedNode, options, isRoot, rootLayout, svgStyles) {
    var _a, _b, _c, _d;
    if (isInstanceOfElement(clonedNode, Element)) {
      const selected = options.stylePropertiesForNode ? options.stylePropertiesForNode(nativeNode) : options.includeStyleProperties;
      const pathStyles = svgStyles === null || svgStyles === void 0 ? void 0 : svgStyles.pathStyles;
      const styledPath = selected == null && pathStyles ? cloneSiblingPathStyle(nativeNode, clonedNode, options, pathStyles) : void 0;
      if (styledPath && styledPath.copy !== clonedNode) {
        clonedNode = styledPath.copy;
        (_a = getTask(options)) === null || _a === void 0 ? void 0 : _a.registerClone(clonedNode, nativeNode);
      }
      const sourceStyle = (_b = styledPath === null || styledPath === void 0 ? void 0 : styledPath.style) !== null && _b !== void 0 ? _b : cloneCSSStyle(nativeNode, clonedNode, options, selected, isRoot);
      if ((svgStyles === null || svgStyles === void 0 ? void 0 : svgStyles.preserveInstancePaint) && selected == null) {
        restoreSVGInstancePaint(nativeNode, clonedNode);
      }
      const viewport = isRoot ? rootLayout === null || rootLayout === void 0 ? void 0 : rootLayout.documentViewport : void 0;
      if (viewport)
        normalizeDocumentViewport(clonedNode, viewport);
      clonePseudoElements(nativeNode, clonedNode, selected, options);
      const scrollbarClass = await cloneScrollbarStyles(nativeNode, clonedNode, options, selected, viewport !== void 0);
      if (viewport === null || viewport === void 0 ? void 0 : viewport.trailingScrollbar)
        viewport.trailingScrollbar.scrollbarClass = scrollbarClass;
      cloneInputValue(nativeNode, clonedNode);
      cloneOptionSelection(nativeNode, clonedNode);
      cloneClipPathReferences(nativeNode, clonedNode);
      if (isInstanceOfElement(nativeNode, HTMLIFrameElement) && readDOMProperty(clonedNode, "tagName") === "DIV") {
        let scrollLeft = 0;
        let scrollTop = 0;
        try {
          scrollLeft = readDOMProperty(readDOMProperty(nativeNode, "contentWindow"), "scrollX");
          scrollTop = readDOMProperty(readDOMProperty(nativeNode, "contentWindow"), "scrollY");
        } catch (_e) {
        }
        cloneScrollState(nativeNode, readDOMProperty(clonedNode, "firstElementChild"), options, scrollLeft, scrollTop);
        writeDOMProperty(readDOMProperty(clonedNode, "style"), "overflow", "hidden");
        if (!readDOMProperty(readDOMProperty(clonedNode, "style"), "transform") || readDOMProperty(readDOMProperty(clonedNode, "style"), "transform") === "none") {
          writeDOMProperty(readDOMProperty(clonedNode, "style"), "transform", "translate(0px, 0px)");
        }
      } else if (!(viewport === null || viewport === void 0 ? void 0 : viewport.trailingScrollbar)) {
        cloneScrollState(nativeNode, clonedNode, options);
      }
      if (sourceStyle)
        restoreScrollbarBox(nativeNode, clonedNode, sourceStyle, selected);
      freezeScrollbarPresence(nativeNode, clonedNode, sourceStyle);
      if (viewport === null || viewport === void 0 ? void 0 : viewport.anchorAbsoluteDescendants) {
        readDOMMethod(readDOMProperty(clonedNode, "style"), "setProperty")("position", "relative", "important");
      }
      if (rootLayout) {
        normalizeRootLayout(rootLayout, nativeNode, clonedNode, isRoot);
        if (isRoot && !viewport && sourceStyle && !options.includeStyleProperties && !options.stylePropertiesForNode)
          rootLayout.retainedInsets = normalizeRootInsets(nativeNode, clonedNode, sourceStyle, options, rootLayout.fixedHooks, rootLayout.fractionalFixed);
        if (!isRoot && sourceStyle && !selected) {
          preserveNestedBlockSize(rootLayout.nestedBlockSize, nativeNode, clonedNode, sourceStyle);
        }
        bindContentVisibility(rootLayout.visibility, nativeNode, clonedNode, selected);
      }
      const animationState = (_c = getTask(options)) === null || _c === void 0 ? void 0 : _c.cssAnimations;
      animationState === null || animationState === void 0 ? void 0 : animationState.rememberStylesheet(nativeNode, clonedNode);
      if (sourceStyle)
        animationState === null || animationState === void 0 ? void 0 : animationState.observe(nativeNode, clonedNode, sourceStyle, selected);
      animationState === null || animationState === void 0 ? void 0 : animationState.sealBaseline(clonedNode);
      if (viewport)
        applyStyle(clonedNode, {
          width: options.width == null ? viewport.width : void 0,
          height: options.height == null ? viewport.height : void 0
        });
      if (!isRoot && (rootLayout === null || rootLayout === void 0 ? void 0 : rootLayout.fixedHooks))
        rememberFixedHookBaseline(rootLayout.fixedHooks, nativeNode, clonedNode);
      (_d = options.onCloneNode) === null || _d === void 0 ? void 0 : _d.call(options, nativeNode, clonedNode);
    }
    return clonedNode;
  }
  async function ensureSVGSymbols(source, clone, options) {
    await embedSVGReferences(source, clone, options, (definition, preserveInstancePaint) => cloneNode(definition, options, true, false, readDOMProperty(clone, "ownerDocument"), void 0, preserveInstancePaint ? { preserveInstancePaint } : void 0));
    return clone;
  }
  async function cloneNode(node, options, isRoot, resolveSymbols = true, targetDocument, rootLayout, svgStyles) {
    var _a;
    const task = getTask(options);
    task === null || task === void 0 ? void 0 : task.check();
    const yieldToBrowser = task === null || task === void 0 ? void 0 : task.maybeYieldClone();
    if (yieldToBrowser)
      await yieldToBrowser;
    task === null || task === void 0 ? void 0 : task.check();
    if (readDOMProperty(node, "nodeType") === Node.COMMENT_NODE)
      return null;
    if (!isRoot && readDOMProperty(node, "nodeType") === 1 && ((_a = options.exclude) === null || _a === void 0 ? void 0 : _a.some((selector3) => readDOMMethod(node, "matches")(selector3)))) {
      task === null || task === void 0 ? void 0 : task.excludeSource(node);
      return null;
    }
    if (!isRoot && options.filter && !options.filter(node)) {
      task === null || task === void 0 ? void 0 : task.excludeSource(node);
      return null;
    }
    const copyDocument = targetDocument || createCloneDocument(readDOMProperty(node, "ownerDocument"));
    const releaseScrollbarStyles = isRoot ? beginScrollbarStyleScope(options) : void 0;
    const result = Promise.resolve(node).then((clonedNode) => cloneSingleNode(clonedNode, options, copyDocument, resolveSymbols, isRoot)).then((clonedNode) => {
      if (isInstanceOfElement(node, Element)) {
        task === null || task === void 0 ? void 0 : task.registerClone(clonedNode, node);
      }
      return cloneChildren(node, clonedNode, options, copyDocument, resolveSymbols, rootLayout, svgStyles === null || svgStyles === void 0 ? void 0 : svgStyles.preserveInstancePaint);
    }).then((clonedNode) => decorate(node, clonedNode, options, isRoot, rootLayout, svgStyles)).then((clonedNode) => isRoot && resolveSymbols ? ensureSVGSymbols(node, clonedNode, options) : clonedNode);
    if (!releaseScrollbarStyles)
      return result;
    return result.then((clone) => {
      releaseScrollbarStyles();
      return clone;
    }, (error) => {
      releaseScrollbarStyles();
      throw error;
    });
  }

  // node_modules/html-to-image/es/body-canvas-background.js
  function prepareBodyCanvasBackground(body, options, width, height) {
    if (readDOMProperty(body, "localName") !== "body" || options.width != null || options.height != null || options.includeStyleProperties || options.stylePropertiesForNode || options.backgroundColor || Object.keys(options.style || {}).length)
      return;
    const owner = readDOMProperty(body, "ownerDocument");
    const root = readDOMProperty(owner, "documentElement");
    const view = readDOMProperty(owner, "defaultView");
    if (!view || body !== readDOMProperty(owner, "body") || root !== readDOMProperty(body, "parentElement") || readDOMProperty(owner, "compatMode") !== "CSS1Compat")
      return;
    const computed = readDOMMethod(view, "getComputedStyle");
    const rootValue = readDOMMethod(computed(root), "getPropertyValue");
    const bodyValue = readDOMMethod(computed(body), "getPropertyValue");
    const image = bodyValue("background-image");
    if (!image || image === "none" || rootValue("background-image") !== "none" || !["transparent", "rgba(0, 0, 0, 0)"].includes(rootValue("background-color")) || !/^scroll(?:,\s*scroll)*$/.test(bodyValue("background-attachment")))
      return;
    if ([rootValue, bodyValue].some((value2) => value2("display") !== "block" || value2("position") !== "static" || value2("contain") !== "none" || !["", "visible"].includes(value2("content-visibility")) || hasLocalTransform(value2)) || ["padding", "border-width"].some((name) => rootValue(name) !== "0px") || rootValue("opacity") !== "1" || rootValue("filter") !== "none" || rootValue("visibility") !== "visible")
      return;
    const rootBox = readDOMMethod(root, "getBoundingClientRect")();
    const bodyBox = readDOMMethod(body, "getBoundingClientRect")();
    const rootWidth = readDOMProperty(rootBox, "width");
    const rootHeight = readDOMProperty(rootBox, "height");
    const x = readDOMProperty(rootBox, "left") - readDOMProperty(bodyBox, "left");
    const y = readDOMProperty(rootBox, "top") - readDOMProperty(bodyBox, "top");
    if (rootWidth <= 0 || rootHeight <= 0)
      return;
    const padding = [
      Math.max(0, y),
      Math.max(0, width - x - rootWidth),
      Math.max(0, height - y - rootHeight),
      Math.max(0, x)
    ].map((side) => `${side}px`).join(" ");
    return {
      left: Math.min(0, x),
      top: Math.min(0, y),
      width: rootWidth,
      height: rootHeight,
      padding
    };
  }
  function paintBodyCanvasBackground(svg, body, background) {
    const foreground = readDOMProperty(body, "parentElement");
    const bodyStyle = readDOMProperty(body, "style");
    const value2 = readDOMMethod(bodyStyle, "getPropertyValue");
    const image = value2("background-image");
    if (!foreground || !image || image === "none")
      return;
    const owner = readDOMProperty(svg, "ownerDocument");
    const layer = readDOMMethod(foreground, "cloneNode")(false);
    const plate = readDOMMethod(owner, "createElementNS")("http://www.w3.org/1999/xhtml", "div");
    const style = readDOMProperty(plate, "style");
    const { left, top, width, height, padding } = background;
    writeDOMProperty(style, "cssText", `position:absolute;left:${left}px;top:${top}px;width:${width}px;height:${height}px;padding:${padding};background-origin:content-box;background-clip:border-box;`);
    const set = readDOMMethod(style, "setProperty");
    const properties2 = [
      "background-image",
      "background-color",
      "background-position",
      "background-size",
      "background-repeat",
      "background-blend-mode"
    ];
    properties2.forEach((name) => set(name, value2(name)));
    const setForeground = readDOMMethod(bodyStyle, "setProperty");
    setForeground("background-image", "none");
    setForeground("background-color", "transparent");
    readDOMMethod(layer, "appendChild")(plate);
    readDOMMethod(svg, "insertBefore")(layer, foreground);
  }

  // node_modules/html-to-image/es/inset-shadow-snapshot.js
  var htmlNS = "http://www.w3.org/1999/xhtml";
  var integerPixels = /^-?\d+px$/;
  var zero2 = (value2) => /^(?:0(?:px|%)?\s*)*$/.test(value2);
  var initial3 = (value2, expected) => !value2 || value2 === expected;
  var responsive2 = /(?:var|env|attr|calc|min|max|clamp|anchor|anchor-size)\s*\(|(?:\d|\.)(?:[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max)|r?em|ex|ch|r?lh)\b|\\/i;
  var geometry3 = [
    "width",
    "height",
    "left",
    "right",
    "top",
    "bottom",
    ...["left", "right", "top", "bottom"].map((side) => `margin-${side}`),
    ...["left", "right", "top", "bottom"].map((side) => `padding-${side}`),
    "inline-size",
    "block-size",
    ...["inline-start", "inline-end", "block-start", "block-end"].map((side) => `inset-${side}`),
    ...["inline-start", "inline-end", "block-start", "block-end"].map((side) => `margin-${side}`),
    ...["inline-start", "inline-end", "block-start", "block-end"].map((side) => `padding-${side}`),
    ...["left", "right", "top", "bottom"].map((side) => `border-${side}-width`)
  ];
  var tags = /* @__PURE__ */ new Set([
    "div",
    "span",
    "p",
    "section",
    "article",
    "main",
    "aside",
    "header",
    "footer"
  ]);
  var ghostProperties = /* @__PURE__ */ new Set([
    "content",
    "display",
    "float",
    "position",
    "left",
    "top",
    "width",
    "height",
    "margin",
    "margin-top",
    "margin-right",
    "margin-bottom",
    "margin-left",
    "overflow",
    "overflow-x",
    "overflow-y",
    "scroll-snap-align",
    "scroll-margin-left",
    "scroll-margin-right",
    "scroll-margin-top",
    "scroll-margin-bottom"
  ]);
  function opaqueColor(value2) {
    if (/^(?:black|silver|gray|white|maroon|red|purple|fuchsia|green|lime|olive|yellow|navy|blue|teal|aqua|orange)$/.test(value2))
      return true;
    const match = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(1))?\s*\)$/.exec(value2);
    return !!match && match.slice(1, 4).every((channel2) => Number(channel2) <= 255);
  }
  function shadows(value2, width, height) {
    const items = value2.match(/(?:rgba?\([^)]*\)|[^,])+/g);
    if (!items || items.length > 8)
      return void 0;
    const layers = [];
    for (let index = 0; index < items.length; index += 1) {
      const tokens = items[index].trim().match(/rgba?\([^)]*\)|[^\s]+/g) || [];
      if (tokens.filter((token) => token === "inset").length !== 1)
        return void 0;
      const colors = tokens.filter(opaqueColor);
      if (colors.length !== 1)
        return void 0;
      const lengths = tokens.filter((token) => token !== "inset" && token !== colors[0]);
      if (lengths.length < 2 || lengths.length > 4 || lengths.some((token) => token !== "0" && !integerPixels.test(token)))
        return void 0;
      const numbers = lengths.map(parseFloat);
      if (numbers.slice(2).some((number2) => number2 !== 0))
        return void 0;
      const [x, y] = numbers, bands = [];
      if (x) {
        const size = Math.min(Math.abs(x), width);
        bands.push({
          left: x > 0 ? 0 : width - size,
          top: 0,
          width: size,
          height,
          color: colors[0]
        });
      }
      if (y) {
        const size = Math.min(Math.abs(y), height);
        bands.push({
          left: 0,
          top: y > 0 ? 0 : height - size,
          width,
          height: size,
          color: colors[0]
        });
      }
      layers.push(bands);
    }
    return layers.reverse().reduce((bands, layer) => bands.concat(layer), []);
  }
  function safeInsetShadowRules(rules, root) {
    return Array.from(rules).every((rule) => {
      var _a;
      if (rule.type === CSSRule.STYLE_RULE) {
        const item = rule;
        if (((_a = item.cssRules) === null || _a === void 0 ? void 0 : _a.length) || !/^\.u[a-z0-9]+::(?:before|after)$/.test(item.selectorText))
          return false;
        const origin = item.selectorText.replace(/::(?:before|after)$/, "");
        if (root.querySelectorAll(origin).length !== 1)
          return false;
        const style = item.style, value2 = (name) => style.getPropertyValue(name);
        return ['""', "''"].includes(value2("content")) && ["", "initial", "static"].includes(value2("position")) && value2("display") === "block" && value2("float") === "left" && value2("width") === "100%" && value2("height") === "1px" && value2("margin-top") === "0px" && value2("margin-left") === "0px" && value2("margin-right") === "-100%" && value2("margin-bottom") === "-1px" && value2("overflow-x") === "hidden" && value2("overflow-y") === "hidden" && ["start", "start start"].includes(value2("scroll-snap-align")) && ["left", "right", "top", "bottom"].every((side) => integerPixels.test(value2("scroll-margin-" + side))) && Array.from(style).every((name) => value2(name) === "initial" && style.getPropertyPriority(name) === "important" || ghostProperties.has(name) && style.getPropertyPriority(name) === "important" && !responsive2.test(value2(name)) && !/[a-z-]+\s*\(/i.test(value2(name)));
      }
      const group = rule;
      return /^@layer(?:\s+[\w.-]+)?\s*\{/.test(rule.cssText) && !!group.cssRules && safeInsetShadowRules(group.cssRules, root);
    });
  }
  function safeBox(node) {
    const style = node.style, value2 = (name) => style.getPropertyValue(name);
    if (Array.from(style).includes("all") || /(?:^|;)\s*all\s*:/i.test(node.getAttribute("style") || "") || !tags.has(node.localName) || node.namespaceURI !== htmlNS || Array.from(node.attributes).some((attr) => attr.namespaceURI !== "http://www.w3.org/2000/xmlns/" && (attr.namespaceURI || !["id", "class", "style"].includes(attr.name))) || !["block", "inline-block"].includes(value2("display")) || value2("display") === "inline-block" && value2("vertical-align") !== "top" || !["static", "relative", "absolute"].includes(value2("position")) || !initial3(value2("opacity"), "1") || !initial3(value2("visibility"), "visible") || !initial3(value2("zoom"), "1") || !initial3(value2("writing-mode"), "horizontal-tb") || !initial3(value2("direction"), "ltr") || !initial3(value2("float"), "none") || !initial3(value2("clear"), "none") || !initial3(value2("column-count"), "auto") || !initial3(value2("column-width"), "auto") || !initial3(value2("contain"), "none") || !initial3(value2("container-type"), "normal") || !initial3(value2("content-visibility"), "visible") || !initial3(value2("isolation"), "auto") || !initial3(value2("mix-blend-mode"), "normal") || !initial3(value2("clip"), "auto") || !initial3(value2("transform-style"), "flat") || !initial3(value2("will-change"), "auto") || !initial3(value2("animation-name"), "none") || !["", "0s"].includes(value2("transition-duration")) || !["", "0s"].includes(value2("transition-delay")) || !["", "normal", "none"].includes(value2("content")) || !["", "normal", "auto"].includes(value2("position-anchor")) || !initial3(value2("anchor-name"), "none") || !initial3(value2("position-area"), "none") || !initial3(value2("position-try"), "none") || !["", "auto"].includes(value2("z-index")) && !/^\d+$/.test(value2("z-index")) || [
      "transform",
      "translate",
      "scale",
      "rotate",
      "perspective",
      "offset-path",
      "filter",
      "backdrop-filter",
      "clip-path",
      "background-image",
      "border-image-source",
      "mask-image",
      "mask-border-source",
      "-webkit-mask-box-image-source",
      "-webkit-box-reflect",
      "text-shadow"
    ].some((name) => !initial3(value2(name), "none")) || ["mask-border", "-webkit-mask-box-image"].some((name) => value2(name) && !/^none(?:\s|$)/.test(value2(name))) || Array.from(style).some((name) => name.startsWith("--") || responsive2.test(value2(name)) || (value2(name).match(/[a-z-]+\s*\(/gi) || []).some((match) => !/^rgba?\s*\($/i.test(match))))
      return false;
    return geometry3.every((name) => !value2(name) || value2(name) === "auto" || integerPixels.test(value2(name)));
  }
  function ownerBands(node) {
    const style = node.style, value2 = (name) => style.getPropertyValue(name);
    if (!["relative", "absolute"].includes(value2("position")) || !["overflow-x", "overflow-y"].every((name) => initial3(value2(name), "visible")) || !integerPixels.test(value2("width")) || !integerPixels.test(value2("height")) || !["content-box", "border-box"].includes(value2("box-sizing") || "content-box") || !["left", "right", "top", "bottom"].every((side) => zero2(value2("padding-" + side)) && zero2(value2("border-" + side + "-width"))) || !["inline-start", "inline-end", "block-start", "block-end"].every((side) => zero2(value2("padding-" + side)) && zero2(value2("border-" + side + "-width"))) || !["min-width", "min-height", "min-inline-size", "min-block-size"].every((name) => zero2(value2(name))) || !["max-width", "max-height", "max-inline-size", "max-block-size"].every((name) => initial3(value2(name), "none")) || !initial3(value2("aspect-ratio"), "auto") || Array.from(style).some((name) => name.includes("radius") && !zero2(value2(name))) || !initial3(value2("scroll-snap-type"), "none") || Array.from(node.childNodes).some((child) => child.nodeType !== Node.ELEMENT_NODE && child.nodeType !== Node.COMMENT_NODE && child.textContent) || Array.from(node.children).some((child) => !["relative", "absolute"].includes(child.style.position)))
      return void 0;
    const width = parseFloat(value2("width")), height = parseFloat(value2("height"));
    if (width <= 0 || height <= 0 || width > 4096 || height > 4096)
      return void 0;
    if (!initial3(value2("inline-size"), `${width}px`) || !initial3(value2("block-size"), `${height}px`))
      return void 0;
    return shadows(value2("box-shadow"), width, height);
  }
  function normalizeInsetShadows(svg, root, rulesSafe) {
    const parsed = svg.ownerDocument;
    if (!rulesSafe || parsed.defaultView !== null || parsed.contentType !== "image/svg+xml" || root.ownerDocument !== parsed || !svg.contains(root))
      return false;
    const nodes = [
      root,
      ...Array.from(root.querySelectorAll("*"))
    ];
    if (nodes.length > 128)
      return false;
    const owners = nodes.filter((node) => node.style.boxShadow && node.style.boxShadow !== "none");
    if (!owners.length || owners.length > 16)
      return false;
    if (!nodes.every(safeBox))
      return false;
    const plans = owners.map((node) => ({ node, bands: ownerBands(node) }));
    if (plans.some((plan) => !plan.bands) || !plans.some((plan) => plan.bands.length))
      return false;
    const prepared = plans.map(({ node, bands }) => {
      const fragment = parsed.createDocumentFragment();
      const children = [];
      bands.forEach((band) => {
        const child = parsed.createElementNS(htmlNS, "div");
        const declarations = {
          all: "initial",
          display: "block",
          position: "absolute",
          left: `${band.left}px`,
          top: `${band.top}px`,
          width: `${band.width}px`,
          height: `${band.height}px`,
          margin: "0",
          border: "0",
          padding: "0",
          "border-radius": "0",
          "box-sizing": "border-box",
          "background-color": band.color,
          "pointer-events": "none",
          "scroll-snap-align": "none",
          "z-index": "auto"
        };
        Object.keys(declarations).forEach((name) => child.style.setProperty(name, declarations[name], "important"));
        fragment.append(child);
        children.push(child);
      });
      const originalStyle = node.getAttribute("style");
      const surrogate = parsed.createElementNS(htmlNS, "div");
      if (originalStyle != null)
        surrogate.setAttribute("style", originalStyle);
      surrogate.style.setProperty("box-shadow", "none", "important");
      return {
        node,
        fragment,
        children,
        originalStyle,
        style: surrogate.getAttribute("style")
      };
    });
    try {
      prepared.forEach(({ node, fragment, style }) => {
        node.setAttribute("style", style);
        node.insertBefore(fragment, node.firstChild);
      });
      return true;
    } catch (_a) {
      prepared.forEach(({ node, children, originalStyle }) => {
        children.forEach((child) => {
          if (child.parentNode === node)
            child.remove();
        });
        if (originalStyle == null)
          node.removeAttribute("style");
        else
          node.setAttribute("style", originalStyle);
      });
      return false;
    }
  }

  // node_modules/html-to-image/es/firefox-video-raster.js
  var htmlNS2 = "http://www.w3.org/1999/xhtml";
  var pixelBudget = 1024 * 1024;
  var appUnitsPerPixel = 60;
  var pixels3 = /^-?\d+(?:\.\d+)?px$/;
  var percentages2 = /^(\d+(?:\.\d+)?)% (\d+(?:\.\d+)?)%$/;
  function pausedFrame(video) {
    return readDOMProperty(video, "paused") && !readDOMProperty(video, "seeking") && !readDOMProperty(video, "controls") && !readDOMProperty(video, "poster") && !readDOMProperty(video, "srcObject") && readDOMProperty(video, "textTracks").length === 0 && !!readDOMProperty(video, "currentSrc") && readDOMProperty(video, "readyState") >= readDOMProperty(video, "HAVE_CURRENT_DATA");
  }
  function matchesBox(image, box) {
    return ["width", "height", "left", "top"].every((name) => {
      const value2 = image.style[name];
      return pixels3.test(value2) && parseFloat(value2) === box[name];
    });
  }
  function observeFirefoxVideo(root, task, width, height, pixelRatio) {
    if (![1, 2, 3].includes(pixelRatio) || ![width, height].every((size) => Number.isInteger(size) && size > 0) || width * pixelRatio > 2048 || height * pixelRatio > 2048 || width * height * pixelRatio * pixelRatio > pixelBudget || task.options.onCloneNode || !/\bGecko\/20100101 Firefox\/157\.0\b/.test(navigator.userAgent) || !navigator.platform.startsWith("Mac") || document.visibilityState !== "visible" || typeof ResizeObserver === "undefined")
      return void 0;
    const signal = task.context.signal;
    let observer;
    let gridConfirmed = false;
    const stop = () => {
      observer === null || observer === void 0 ? void 0 : observer.disconnect();
      observer = void 0;
      gridConfirmed = false;
      signal.removeEventListener("abort", stop);
      document.removeEventListener("visibilitychange", stop);
    };
    try {
      if (readDOMProperty(root, "ownerDocument") !== document || readDOMProperty(root, "localName") !== "div" || readDOMProperty(root, "childElementCount") !== 1)
        return void 0;
      const video = readDOMProperty(root, "firstElementChild");
      if (readDOMProperty(video, "namespaceURI") !== htmlNS2 || readDOMProperty(video, "localName") !== "video" || !pausedFrame(video) || readDOMProperty(video, "offsetParent") !== root)
        return void 0;
      const viewport = readDOMMethod(root, "getBoundingClientRect")();
      if (viewport.width !== width || viewport.height !== height || ![viewport.left, viewport.top].every((value2) => Number.isInteger(value2 * pixelRatio)))
        return void 0;
      const rect = readDOMMethod(video, "getBoundingClientRect")();
      if (!rect.width || !rect.height)
        return void 0;
      const box = {
        width: rect.width,
        height: rect.height,
        left: rect.left - viewport.left,
        top: rect.top - viewport.top
      };
      const mediaSource = readDOMProperty(video, "currentSrc");
      const mediaTime = readDOMProperty(video, "currentTime");
      const copies = /* @__PURE__ */ new WeakMap();
      observer = new ResizeObserver(([entry]) => {
        var _a, _b;
        if (!observer)
          return;
        const css = (_a = entry === null || entry === void 0 ? void 0 : entry.contentBoxSize) === null || _a === void 0 ? void 0 : _a[0];
        const device = (_b = entry === null || entry === void 0 ? void 0 : entry.devicePixelContentBoxSize) === null || _b === void 0 ? void 0 : _b[0];
        gridConfirmed = !!css && !!device && css.inlineSize === width && css.blockSize === height && device.inlineSize === width * pixelRatio && device.blockSize === height * pixelRatio;
      });
      observer.observe(root, { box: "device-pixel-content-box" });
      signal.addEventListener("abort", stop, { once: true });
      document.addEventListener("visibilitychange", stop, { once: true });
      return {
        rememberClone(copy) {
          const image = readDOMProperty(copy, "firstElementChild");
          if (!observer || !image || image.localName !== "img" || task.getCloneSource(image) !== video || readDOMProperty(video, "currentSrc") !== mediaSource || readDOMProperty(video, "currentTime") !== mediaTime || !pausedFrame(video) || !matchesBox(image, box))
            return;
          const currentViewport = readDOMMethod(root, "getBoundingClientRect")();
          if (currentViewport.left !== viewport.left || currentViewport.top !== viewport.top)
            return;
          const source = image.getAttribute("src");
          const naturalWidth = readDOMProperty(image, "naturalWidth");
          const naturalHeight = readDOMProperty(image, "naturalHeight");
          if ((source === null || source === void 0 ? void 0 : source.startsWith("data:image/png;base64,")) && naturalWidth && naturalHeight && naturalWidth * naturalHeight <= pixelBudget)
            copies.set(image, { source, box, naturalWidth, naturalHeight });
        },
        finish(copy) {
          const confirmed = gridConfirmed && document.visibilityState === "visible";
          stop();
          const image = readDOMProperty(copy, "firstElementChild");
          return confirmed && image ? copies.get(image) : void 0;
        },
        stop
      };
    } catch (_a) {
      stop();
      return void 0;
    }
  }
  function firefoxVideoDestination(root, frame) {
    const image = root.firstElementChild;
    if (root.childElementCount !== 1 || (image === null || image === void 0 ? void 0 : image.namespaceURI) !== htmlNS2 || image.localName !== "img" || image.hasAttribute("hidden") || image.hasAttribute("popover") || image.getAttribute("srcset") || image.getAttribute("src") !== frame.source || !matchesBox(image, frame.box))
      return void 0;
    const style = image.style;
    const fit = style.objectFit;
    const position = percentages2.exec(style.objectPosition);
    if (!position || Number(position[1]) > 100 || Number(position[2]) > 100 || !["cover", "contain", "fill", "none", "scale-down"].includes(fit) || !["", "none"].includes(style.getPropertyValue("object-view-box")) || !["", "auto"].includes(style.imageRendering) || !["", "none"].includes(style.outlineStyle) || !["", "none"].includes(style.backgroundImage))
      return void 0;
    const width = Math.round(frame.box.width * appUnitsPerPixel);
    const height = Math.round(frame.box.height * appUnitsPerPixel);
    const naturalWidth = frame.naturalWidth * appUnitsPerPixel;
    const naturalHeight = frame.naturalHeight * appUnitsPerPixel;
    let paintedWidth = width;
    let paintedHeight = height;
    if (fit === "none") {
      paintedWidth = naturalWidth;
      paintedHeight = naturalHeight;
    } else if (fit !== "fill") {
      const cover = fit === "cover";
      const ratio = Math.fround(naturalWidth / naturalHeight);
      const widthAtFullHeight = Math.fround(height * ratio);
      if (width < widthAtFullHeight === cover) {
        paintedWidth = Math.round(widthAtFullHeight);
      } else {
        paintedHeight = Math.round(Math.fround(width * Math.fround(1 / ratio)));
      }
      if (!cover) {
        if (width - paintedWidth < appUnitsPerPixel)
          paintedWidth = width;
        if (height - paintedHeight < appUnitsPerPixel)
          paintedHeight = height;
      }
      if (fit === "scale-down") {
        paintedWidth = Math.min(paintedWidth, naturalWidth);
        paintedHeight = Math.min(paintedHeight, naturalHeight);
      }
    }
    const offset = (space, percentage) => Math.round(Math.fround(space * Math.fround(Number(percentage) / 100))) / appUnitsPerPixel;
    return {
      image,
      width: paintedWidth / appUnitsPerPixel,
      height: paintedHeight / appUnitsPerPixel,
      left: offset(width - paintedWidth, position[1]),
      top: offset(height - paintedHeight, position[2])
    };
  }

  // node_modules/html-to-image/es/opaque-snapshot.js
  var htmlNS3 = "http://www.w3.org/1999/xhtml";
  var svgNS = "http://www.w3.org/2000/svg";
  var zero3 = (value2) => !value2 || /^(?:0(?:px|%)?\s*)+$/.test(value2);
  var initial4 = (value2, expected) => !value2 || value2 === expected;
  var onlyAttributes = (element, names) => Array.from(element.attributes).every((attribute) => attribute.namespaceURI === "http://www.w3.org/2000/xmlns/" || !attribute.namespaceURI && names.includes(attribute.name));
  function opaqueColor2(value2) {
    return /^(?:black|silver|gray|white|maroon|red|purple|fuchsia|green|lime|olive|yellow|navy|blue|teal|aqua|orange)$/.test(value2) || /^rgb\(\s*\d+(?:\.\d+)?\s*,\s*\d+(?:\.\d+)?\s*,\s*\d+(?:\.\d+)?\s*\)$/.test(value2) || /^rgba\(\s*\d+(?:\.\d+)?\s*,\s*\d+(?:\.\d+)?\s*,\s*\d+(?:\.\d+)?\s*,\s*1\s*\)$/.test(value2);
  }
  function mayHaveOpaqueBackground(root) {
    try {
      return readDOMProperty(root, "namespaceURI") === htmlNS3 && readDOMProperty(root, "localName") === "div" && opaqueColor2(readDOMProperty(readDOMProperty(root, "style"), "backgroundColor"));
    } catch (_a) {
      return true;
    }
  }
  function coversViewport(root, viewportWidth, viewportHeight, onlyFixedImage = false, allowBitmapBackground = false, preparation) {
    var _a;
    const style = root.style;
    const value2 = (name) => style.getPropertyValue(name);
    const layer = preparation === "layer";
    const validClip = (name) => initial4(value2(name), "border-box") || layer && ["content-box", "border-box, border-box"].includes(value2(name));
    const width = layer ? parseFloat(value2("width")) : viewportWidth;
    const height = layer ? parseFloat(value2("height")) : viewportHeight;
    if (layer && (!integralViewport(width, height) || width > viewportWidth || height > viewportHeight) || value2("width") !== `${width}px` || value2("height") !== `${height}px` || !["block", "flow-root"].includes(value2("display")) || !initial4(value2("visibility"), "visible") || !initial4(value2("opacity"), "1") || !initial4(value2("direction"), "ltr") || !["", "auto", "none"].includes(value2("appearance")) || !initial4(value2("writing-mode"), "horizontal-tb") || !initial4(value2("zoom"), "1") || !initial4(value2("float"), "none") || !initial4(value2("content"), "normal") || !["", "auto", "normal"].includes(value2("position-anchor")) || !initial4(value2("position-area"), "none") || !initial4(value2("position-try"), "none") || !initial4(value2("position-visibility"), "anchors-visible") || !validClip("background-clip") || !validClip("-webkit-background-clip") || !allowBitmapBackground && !initial4(value2("background-image"), "none") || !initial4(value2("animation-name"), "none"))
      return false;
    const position = value2("position");
    if (!["static", "relative", "absolute"].includes(position))
      return false;
    const isolated = root.localName === "img" || onlyFixedImage || position === "absolute" || value2("display") === "flow-root" || ["overflow-x", "overflow-y"].every((name) => ["hidden", "scroll", "auto"].includes(value2(name))) || /(?:^|\s)(?:layout|paint|content|strict)(?:\s|$)/.test(value2("contain"));
    if (!isolated)
      return false;
    if (position !== "static" && ![
      ["left", "inset-inline-start"],
      ["top", "inset-block-start"]
    ].every((names) => names.every((name) => zero3(value2(name))) && names.some((name) => value2(name)))) {
      if (position !== "absolute" || root.localName !== "div" || ((_a = root.parentElement) === null || _a === void 0 ? void 0 : _a.childNodes.length) !== 1 || value2("all") || !initial4(value2("align-self"), "auto") || !initial4(value2("justify-self"), "auto") || [
        "left",
        "right",
        "top",
        "bottom",
        "inset-inline-start",
        "inset-inline-end",
        "inset-block-start",
        "inset-block-end"
      ].some((name) => value2(name)))
        return false;
    }
    const absentOrNone = [
      "transform",
      "translate",
      "rotate",
      "scale",
      "filter",
      "backdrop-filter",
      "clip-path",
      "mask-image",
      "mask-border-source",
      "-webkit-mask-box-image-source",
      "offset-path",
      "-webkit-box-reflect"
    ];
    if (absentOrNone.some((name) => {
      const text = value2(name);
      if (layer && name === "clip-path" && /^inset\(\d+px(?: \d+px){0,3}\)$/.test(text))
        return false;
      return !initial4(text, "none");
    }))
      return false;
    if (["mask-border", "-webkit-mask-box-image"].some((name) => {
      const mask = value2(name);
      return mask && !/^none(?:\s|$)/.test(mask);
    }))
      return false;
    if (!initial4(value2("clip"), "auto"))
      return false;
    if (!initial4(value2("mix-blend-mode"), "normal"))
      return false;
    const zeros = [
      "margin-top",
      "margin-right",
      "margin-bottom",
      "margin-left",
      "margin-block-start",
      "margin-block-end",
      "margin-inline-start",
      "margin-inline-end",
      "border-top-width",
      "border-right-width",
      "border-bottom-width",
      "border-left-width"
    ];
    if (zeros.some((name) => !zero3(value2(name))))
      return false;
    if (Array.from(style).some((name) => name.includes("radius") && !zero3(value2(name))))
      return false;
    const dimensions = [
      ["inline-size", `${width}px`],
      ["block-size", `${height}px`],
      ["max-width", "none"],
      ["max-height", "none"],
      ["max-inline-size", "none"],
      ["max-block-size", "none"]
    ];
    if (dimensions.some(([name, expected]) => !initial4(value2(name), expected)))
      return false;
    return ["min-width", "min-height", "min-inline-size", "min-block-size"].every((name) => zero3(value2(name)) || preparation === "wrapper" && value2(name) === "auto");
  }
  function leavesCoverageUnchanged(rules, protectedElements) {
    return Array.from(rules).every((rule) => {
      var _a;
      if (rule.type === CSSRule.FONT_FACE_RULE)
        return true;
      if (rule.type === CSSRule.STYLE_RULE) {
        const styleRule = rule;
        if ((_a = styleRule.cssRules) === null || _a === void 0 ? void 0 : _a.length)
          return false;
        const selector3 = styleRule.selectorText;
        if (/[&]|:(?!:?(?:before|after)\b)/.test(selector3))
          return false;
        const origin = selector3.replace(/::(?:before|after)\b/g, "");
        return protectedElements.every((element) => !element.matches(origin));
      }
      const group = rule;
      return !!group.cssRules && leavesCoverageUnchanged(group.cssRules, protectedElements);
    });
  }
  function parseSnapshot(source) {
    try {
      const xml = decodeURIComponent(source.slice(source.indexOf(",") + 1));
      return new DOMParser().parseFromString(xml, "image/svg+xml").documentElement;
    } catch (_a) {
      return void 0;
    }
  }
  function hasLinearGradientBackground(svg, allowNonRepeating) {
    const gradient = allowNonRepeating ? /^(?:repeating-)?linear-gradient\(/i : /^repeating-linear-gradient\(/i;
    try {
      const candidates2 = svg.querySelectorAll('[style*="linear-gradient(" i]');
      return Array.from(candidates2).some((candidate) => {
        var _a;
        const value2 = (_a = candidate.style) === null || _a === void 0 ? void 0 : _a.backgroundImage;
        return !!value2 && splitCssList(value2).some((layer) => gradient.test(layer));
      });
    } catch (_a) {
      return false;
    }
  }
  function integralViewport(width, height) {
    return width > 0 && height > 0 && Number.isInteger(width) && Number.isInteger(height);
  }
  var hasDefaultViewport = (svg, width, height) => svg.namespaceURI === svgNS && svg.localName === "svg" && svg.getAttribute("width") === `${width}` && svg.getAttribute("height") === `${height}` && svg.getAttribute("viewBox") === `0 0 ${width} ${height}` && onlyAttributes(svg, ["width", "height", "viewBox"]);
  function viewportContents(svg, width, height) {
    if (!hasDefaultViewport(svg, width, height))
      return;
    const children = Array.from(svg.children);
    const foreign = children.find((node) => node.localName === "foreignObject");
    const root = foreign === null || foreign === void 0 ? void 0 : foreign.firstElementChild;
    if (children.some((child) => child !== foreign && (child.namespaceURI !== svgNS || child.localName !== "style")) || !foreign || foreign.namespaceURI !== svgNS || foreign.getAttribute("width") !== "100%" || foreign.getAttribute("height") !== "100%" || foreign.getAttribute("x") !== "0" || foreign.getAttribute("y") !== "0" || !onlyAttributes(foreign, [
      "width",
      "height",
      "x",
      "y",
      "externalResourcesRequired"
    ]) || foreign.children.length !== 1 || !root || root.namespaceURI !== htmlNS3 || root.hasAttribute("hidden") || root.hasAttribute("popover") || root.hasAttribute("dir") && root.getAttribute("dir") !== "ltr")
      return;
    return { foreign, root };
  }
  var fixedBackgroundWidth = /^(\d+)px(?: auto)?$/;
  function mayHaveDownscaledBackground(node) {
    try {
      if (readDOMProperty(node, "localName") !== "div")
        return false;
      const style = readDOMProperty(node, "style");
      return fixedBackgroundWidth.test(readDOMProperty(style, "backgroundSize"));
    } catch (_a) {
      return false;
    }
  }
  function plainBitmapBackground(source, width, height, downscaleOnly = false) {
    return isolatedBitmap(source, width, height, downscaleOnly ? "sampled" : "direct");
  }
  function isolatedBitmap(source, width, height, pass, naturalSecondLayer = false) {
    var _a;
    if (source.length > 1e6 || ![width, height].every(Number.isSafeInteger) || width <= 0 || height <= 0 || width * height > 1024 * 1024)
      return void 0;
    try {
      const svg = parseSnapshot(source);
      if (!svg || svg.childNodes.length !== 1 || svg.querySelector("style, link"))
        return void 0;
      const contents = viewportContents(svg, width, height);
      if (!contents || contents.foreign.childNodes.length !== 1)
        return void 0;
      const { root } = contents;
      if (root.childNodes.length > 1)
        return void 0;
      const child = root.firstElementChild;
      if (root.childNodes.length && !child || child && child.childNodes.length)
        return void 0;
      const image = child || root;
      const prepareChild = pass === "discarded" && !!child;
      const nodes = child ? [root, child] : [root];
      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        const style2 = node.style;
        const value3 = (name) => style2.getPropertyValue(name);
        const layer = prepareChild && node === image;
        const contentClip = layer && value3("background-clip") === "content-box" && value3("box-sizing") === "border-box";
        const allowedPadding = (side) => {
          const text = value3("padding-" + side);
          return zero3(text) || contentClip && /^\d+px$/.test(text);
        };
        const discardedFlowRoot = pass === "discarded" && node === root && !!child && value3("display") === "flow-root";
        if (node.namespaceURI !== htmlNS3 || node.localName !== "div" || !onlyAttributes(node, ["style", "id", "class"]) || !coversViewport(node, width, height, true, node === image, discardedFlowRoot ? "wrapper" : layer ? "layer" : void 0) || value3("position") !== "static" || !discardedFlowRoot && value3("display") !== "block" || value3("overflow-x") !== "visible" || value3("overflow-y") !== "visible" || !initial4(value3("image-orientation"), "from-image") || !initial4(value3("image-rendering"), "auto") || pass === "sampled" && (!initial4(value3("column-count"), "auto") || !initial4(value3("column-width"), "auto")) || (layer || pass === "sampled") && !initial4(value3("image-resolution"), "1dppx") || !initial4(value3("background-blend-mode"), "normal") && !(layer && naturalSecondLayer && value3("background-blend-mode") === "normal, normal") || !initial4(value3("box-shadow"), "none") || !initial4(value3("outline-style"), "none") || !initial4(value3("border-image-source"), "none") || !initial4(value3("content-visibility"), "visible") || !["top", "right", "bottom", "left"].every(allowedPadding) || // A clone callback can append logical declarations after the copied
        // physical longhands. Inert CSSOM does not resolve that cascade.
        !["inline-start", "inline-end", "block-start", "block-end"].every((side) => allowedPadding(side) && zero3(value3("border-" + side + "-width"))))
          return void 0;
      }
      const style = image.style;
      const value2 = (name) => style.getPropertyValue(name);
      let background = value2("background-image");
      const layered = prepareChild && naturalSecondLayer;
      if (layered) {
        const layers = splitCssList(background);
        if (layers.length !== 2 || !/^linear-gradient\(/i.test(layers[0]) || !/^\d+px \d+px, auto(?: auto)?$/.test(value2("background-size")))
          return void 0;
        background = layers[1];
      }
      const paint2 = (name) => {
        var _a2;
        const text = value2("background-" + name);
        if (!layered)
          return text;
        const list = splitCssList(text);
        return (_a2 = list[1]) !== null && _a2 !== void 0 ? _a2 : list[0];
      };
      const position = paint2("position");
      const repeat = paint2("repeat");
      const cssSize = paint2("size");
      const scaled = pass === "sampled" && repeat === "no-repeat" && fixedBackgroundWidth.exec(cssSize);
      if ((pass === "sampled" ? !scaled : !["auto", "auto auto"].includes(cssSize)) || !["0% 0%", "0px 0px", "0 0"].includes(position) && !(prepareChild && repeat === "no-repeat" && /^\d+px \d+px$/.test(position)) || !["repeat", "no-repeat"].includes(repeat) || paint2("attachment") !== "scroll" || paint2("origin") !== "padding-box")
        return void 0;
      const url = (_a = /^url\(["']?(data:image\/(?:png|jpeg);base64,[A-Za-z0-9+/=]+)["']?\)$/.exec(background)) === null || _a === void 0 ? void 0 : _a[1];
      if (!url)
        return void 0;
      const size = staticBitmapSize(url);
      if (!size || size.width < width || size.height < height || size.width * size.height > 2048 * 2048)
        return void 0;
      if (scaled) {
        const tileWidth = Number(scaled[1]);
        const tileHeight = tileWidth * size.height / size.width;
        if (!url.startsWith("data:image/jpeg;base64,") || !integralViewport(tileWidth, tileHeight) || // Fractional tile heights and reductions smaller than 2x can
        // diverge from CSS even with high-quality source sampling.
        tileWidth * 2 > size.width || tileWidth * 8 < size.width || tileWidth < width || tileHeight < height)
          return void 0;
        return Object.assign(Object.assign({ url }, size), { crop: {
          width: width * size.width / tileWidth,
          height: height * size.height / tileHeight
        } });
      }
      return Object.assign(Object.assign({ url }, size), { crop: void 0 });
    } catch (_b) {
      return void 0;
    }
  }
  function firstJPEGPass(source, width, height, naturalSecondLayer = false) {
    const bitmap = isolatedBitmap(source, width, height, "discarded", naturalSecondLayer);
    if (!bitmap || !bitmap.url.startsWith("data:image/jpeg;base64,"))
      return;
    const start = source.indexOf("%3CforeignObject%20");
    if (start < 0)
      return;
    const layer = encodeURIComponent(`<foreignObject width="${width}" height="${height}"><img xmlns="${htmlNS3}" decoding="sync" style="display:block;width:${bitmap.width}px;height:${bitmap.height}px" src="${bitmap.url}"/></foreignObject>`);
    if (source.length + layer.length > 1e6)
      return;
    return source.slice(0, start) + layer + source.slice(start);
  }
  function reframeUpsampledContain(svg, contents, image, raster, width, height) {
    const { upsampledContain } = raster;
    const { foreign, root } = contents;
    if (!upsampledContain || !coversViewport(root, width, height, true) || Array.from(root.childNodes).some((child) => child.nodeType === Node.TEXT_NODE && child.textContent) || ![root, image].every(({ style }) => opaqueColor2(style.backgroundColor) && initial4(style.backgroundImage, "none") && initial4(style.backgroundClip, "border-box") && initial4(style.getPropertyValue("-webkit-background-clip"), "border-box") && initial4(style.outlineStyle, "none")))
      return false;
    const [clipLeft, clipTop, clipRight, clipBottom] = upsampledContain.clip;
    const [left, top, right, bottom] = upsampledContain.frame;
    const boxLeft = Math.round(clipLeft);
    const boxTop = Math.round(clipTop);
    const clip = root.ownerDocument.createElementNS(htmlNS3, "div");
    clip.style.cssText = `display:block;position:absolute;left:${boxLeft}px;top:${boxTop}px;width:${Math.round(clipRight) - boxLeft}px;height:${Math.round(clipBottom) - boxTop}px;overflow:hidden`;
    clip.style.backgroundColor = image.style.backgroundColor;
    image.style.cssText = `display:block;position:absolute;left:${left - boxLeft}px;top:${top - boxTop}px;width:${right - left}px;height:${bottom - top}px;object-fit:fill`;
    image.style.clipPath = `inset(${clipTop - top}px ${right - clipRight}px ${bottom - clipBottom}px ${clipLeft - left}px)`;
    if (!image.style.clipPath)
      return false;
    image.setAttribute("src", raster.bitmap.replace(/;base64,/i, ";hti-device-grid=1;base64,"));
    image.replaceWith(clip);
    clip.append(image);
    const deviceWidth = String(width * 3);
    const deviceHeight = String(height * 3);
    svg.setAttribute("width", deviceWidth);
    svg.setAttribute("height", deviceHeight);
    svg.setAttribute("viewBox", `0 0 ${deviceWidth} ${deviceHeight}`);
    svg.setAttribute("preserveAspectRatio", "none");
    foreign.setAttribute("width", deviceWidth);
    foreign.setAttribute("height", deviceHeight);
    root.style.width = `${deviceWidth}px`;
    root.style.height = `${deviceHeight}px`;
    root.style.inlineSize = `${deviceWidth}px`;
    root.style.blockSize = `${deviceHeight}px`;
    return true;
  }
  function patternShapeViewport(svg, width, height, shapeTransform) {
    const contents = viewportContents(svg, width, height);
    const root = contents === null || contents === void 0 ? void 0 : contents.root;
    if (!root || root.localName !== "div" || svg.children.length !== 1)
      return void 0;
    const transformed = shapeTransform ? root.firstElementChild : null;
    if (shapeTransform && (transformed === null || transformed === void 0 ? void 0 : transformed.localName) !== "svg")
      return void 0;
    const shapes = [
      "rect",
      "circle",
      "ellipse",
      "path",
      "polygon",
      "polyline",
      "svg",
      "use",
      "g",
      "defs",
      "pattern",
      "symbol"
    ];
    const elements2 = Array.from(root.querySelectorAll("*"));
    if (elements2.length > 128 || elements2.some((element) => element.namespaceURI !== svgNS || !shapes.includes(element.localName)) || Array.from(root.childNodes).some((node) => {
      var _a;
      return node.nodeType === Node.TEXT_NODE && ((_a = node.textContent) === null || _a === void 0 ? void 0 : _a.trim());
    }))
      return void 0;
    const effects = [
      ["opacity", "1"],
      ["fill-opacity", "1"],
      ["stroke", "none"],
      ["filter", "none"],
      ["clip", "auto"],
      ["clip-path", "none"],
      ["mask-image", "none"],
      ["background-image", "none"],
      ["box-shadow", "none"],
      ["mix-blend-mode", "normal"],
      ["animation-name", "none"]
    ];
    const valid = [root, ...elements2].every((element) => {
      const { style } = element;
      const cssTransform = style.getPropertyValue("transform");
      if (effects.some(([property3, expected]) => !initial4(style.getPropertyValue(property3), expected) || !initial4(element.getAttribute(property3) || "", expected)))
        return false;
      if (element === transformed) {
        if (cssTransform !== shapeTransform || !["0px 0px", "0px 0px 0px"].includes(style.transformOrigin) || hasLocalTransform((name2) => name2 === "transform" ? "none" : style.getPropertyValue(name2)) || element.hasAttribute("transform"))
          return false;
      } else if (!initial4(cssTransform, "none"))
        return false;
      if (element === root)
        return initial4(style.backgroundColor, "rgba(0, 0, 0, 0)") || opaqueColor2(style.backgroundColor);
      const name = element.localName;
      const transform = element.getAttribute("transform");
      if (transform && !/^translate\(-?\d+(?:[ ,]+-?\d+)?\)$/.test(transform))
        return false;
      if (name !== "pattern")
        return true;
      const tile = element.firstElementChild;
      const fill = (tile === null || tile === void 0 ? void 0 : tile.style.fill) || (tile === null || tile === void 0 ? void 0 : tile.getAttribute("fill"));
      return element.childElementCount === 1 && element.getAttribute("patternUnits") === "userSpaceOnUse" && !element.hasAttribute("patternTransform") && onlyAttributes(element, ["id", "width", "height", "patternUnits"]) && (tile === null || tile === void 0 ? void 0 : tile.localName) === "rect" && zero3(tile.getAttribute("x") || "") && zero3(tile.getAttribute("y") || "") && !tile.hasAttribute("rx") && !tile.hasAttribute("ry") && tile.getAttribute("width") === element.getAttribute("width") && tile.getAttribute("height") === element.getAttribute("height") && !!fill && opaqueColor2(fill);
    });
    return valid ? contents : void 0;
  }
  function canReadbackIsolatedPicture(svg, width, height, ratio, natural) {
    try {
      if (svg.children.length !== 1)
        return false;
      const contents = viewportContents(svg, width, height);
      const root = contents === null || contents === void 0 ? void 0 : contents.root;
      if (!root || root.localName !== "picture" || root.style.position !== "static" || !opaqueColor2(root.style.backgroundColor) || !initial4(root.style.whiteSpace, "normal") || !initial4(root.style.boxShadow, "none") || !initial4(root.style.outlineStyle, "none") || ["top", "right", "bottom", "left"].some((side) => !zero3(root.style.getPropertyValue("padding-" + side))) || !coversViewport(root, width, height, true) || Array.from(root.childNodes).some((node) => node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.COMMENT_NODE && !(node.nodeType === Node.TEXT_NODE && /^[\t\n\f\r ]*$/.test(node.textContent || ""))))
        return false;
      const image = root.lastElementChild;
      const sources = Array.from(root.children).slice(0, -1);
      if (!image || image.localName !== "img" || image.namespaceURI !== htmlNS3 || !coversViewport(image, width, height) || sources.some((source) => source.localName !== "source" || source.namespaceURI !== htmlNS3 || source.childNodes.length || !["", "none", "inline"].includes(source.style.display) || !initial4(source.style.boxShadow, "none") || !initial4(source.style.outlineStyle, "none") || !initial4(source.style.filter, "none")))
        return false;
      const active = sources.filter((source) => source.getAttribute("srcset"));
      return active.length === 1 && !active[0].hasAttribute("media") && canReadbackPictureBitmap(image, active[0].getAttribute("srcset"), width, height, ratio, natural);
    } catch (_a) {
      return false;
    }
  }
  function inspectOpaqueSnapshot(svg, width, height, visit, checkDensity = false, checkTransparent = false, videoRaster) {
    if (!svg)
      return false;
    let parserStyle;
    try {
      const contents = viewportContents(svg, width, height);
      if (!contents || contents.root.localName !== "div")
        return false;
      const { root, foreign } = contents;
      const color = root.style.backgroundColor;
      const opaqueBackground = opaqueColor2(color);
      const transparent2 = checkTransparent && ["transparent", "rgba(0, 0, 0, 0)"].includes(color);
      if (!opaqueBackground && !transparent2 || !coversViewport(root, width, height))
        return false;
      const videoFrame = videoRaster && matchVideoRaster(root, videoRaster);
      if (root.querySelector("canvas,video,audio,iframe,object,embed,link,script") || !videoFrame && root.querySelector("img") || Array.from(root.querySelectorAll("*")).some((node) => node.namespaceURI !== htmlNS3))
        return false;
      const styles = Array.from(svg.querySelectorAll("style"));
      if (videoFrame && styles.length)
        return false;
      const parserDocument = document.implementation.createHTMLDocument();
      parserStyle = parserDocument.createElement("style");
      parserDocument.head.append(parserStyle);
      let rulesSafe = true;
      let densityRulesSafe = true;
      const validStyles = styles.every((style) => {
        var _a;
        const text = style.textContent || "";
        if (/@import\b|@namespace\b|\\/i.test(text))
          return false;
        parserStyle.textContent = text;
        const rules = (_a = parserStyle.sheet) === null || _a === void 0 ? void 0 : _a.cssRules;
        if (rules && visit) {
          try {
            rulesSafe = rulesSafe && safeInsetShadowRules(rules, root);
          } catch (_b) {
            rulesSafe = false;
          }
          if (checkDensity) {
            try {
              densityRulesSafe = densityRulesSafe && safeDensityRules(rules, root);
            } catch (_c) {
              densityRulesSafe = false;
            }
          }
        }
        return !!rules && leavesCoverageUnchanged(rules, [svg, foreign, root]);
      });
      if (validStyles) {
        try {
          visit === null || visit === void 0 ? void 0 : visit(svg, root, rulesSafe, densityRulesSafe, transparent2, videoFrame);
        } catch (_a) {
        }
      }
      return validStyles && opaqueBackground && !videoFrame;
    } catch (_b) {
      return false;
    } finally {
      parserStyle === null || parserStyle === void 0 ? void 0 : parserStyle.remove();
    }
  }
  function foldFractionalFixed(svg, fractional, width, height) {
    const contents = viewportContents(svg, width, height);
    if (!contents || svg.querySelector("style, link"))
      return false;
    if (contents.root.localName !== "div")
      return false;
    const fixed = Array.from(contents.root.children).filter((node) => {
      var _a;
      return ((_a = node.style) === null || _a === void 0 ? void 0 : _a.position) === "fixed";
    });
    if (!fixed.length || fixed.length !== fractional.size)
      return false;
    const children = Array.from(contents.root.children);
    const changes = [];
    let changed = false;
    for (let index = 0; index < fixed.length; index += 1) {
      const node = fixed[index];
      const path3 = `${children.indexOf(node)}`;
      const transform = fractional.get(path3);
      if (!transform)
        return false;
      const style = node.style;
      if (style.position !== "fixed")
        return false;
      const matrix = style.transform;
      if (matrix === "none")
        continue;
      const match = /^matrix\(1, 0, 0, 1, ([^,]+), ([^)]+)\)$/.exec(matrix);
      if (!match || Number(match[1]) !== transform.x || Number(match[2]) !== transform.y)
        return false;
      const left = parseFloat(style.left);
      const top = parseFloat(style.top);
      if (!Number.isFinite(left) || !Number.isFinite(top))
        return false;
      changes.push({
        style,
        left: `${left + transform.x}px`,
        top: `${top + transform.y}px`
      });
      changed = true;
    }
    changes.forEach(({ style, left, top }) => {
      style.setProperty("left", left);
      style.setProperty("top", top);
      style.setProperty("transform", "matrix(1, 0, 0, 1, 0, 0)");
      style.setProperty("transform-origin", "0 0");
    });
    return changed;
  }
  function reframeFirefoxVideo(svg, frame, width, height) {
    const contents = viewportContents(svg, width, height);
    if (!contents || contents.root.localName !== "div" || svg.children.length !== 1)
      return false;
    const { root } = contents;
    const dest = firefoxVideoDestination(root, frame);
    if (!dest || !coversViewport(root, width, height) || !canReframeVideoSnapshot(root, dest.image))
      return false;
    const owner = svg.ownerDocument;
    const clip = owner.createElementNS(htmlNS3, "div");
    clip.setAttribute("style", dest.image.getAttribute("style") || "");
    clip.style.setProperty("overflow", "hidden");
    const image = owner.createElementNS(htmlNS3, "img");
    image.setAttribute("src", frame.source);
    image.setAttribute("decoding", "sync");
    image.style.cssText = `position:absolute;display:block;left:${dest.left}px;top:${dest.top}px;width:${dest.width}px;height:${dest.height}px;object-fit:fill;object-position:50% 50%`;
    clip.append(image);
    root.replaceChild(clip, dest.image);
    return true;
  }
  function prepareRasterSnapshot(source, width, height, pixelRatio, canvasWidth, canvasHeight, nativeRatio = 0, fillScaledViewport = false, videoViewport, videoRaster, firefoxVideoFrame, embeddedImagePhase, svgShapeReadback, opaqueBackgroundPossible = true, fractionalFixed) {
    let rasterSource = source;
    let denseSource;
    let denseImageSmoothingQuality;
    let denseCrop;
    let appliedVideoViewport;
    let normalizeRaster = false;
    let videoReadback = false;
    const serialize = (svg2) => source.slice(0, source.indexOf(",") + 1) + encodeURIComponent(new XMLSerializer().serializeToString(svg2));
    const sameDimensions = canvasWidth === width && canvasHeight === height;
    const eligible = source.length <= 1e6 && [1, 2, 3].includes(pixelRatio) && sameDimensions;
    const videoEligible = !!videoRaster && sameDimensions && source.length - videoRaster.source.length + encodeURIComponent(videoRaster.bitmap).length <= 1e6;
    const nativeWidth = width * nativeRatio;
    const nativeHeight = height * nativeRatio;
    const fitsNativeViewport = (w, h) => w <= 2048 && h <= 2048 && w * h <= 1024 * 1024;
    const boundedNativeViewport = fitsNativeViewport(nativeWidth, nativeHeight);
    const densityEligible = (eligible || videoEligible) && [2, 3].includes(nativeRatio) && (pixelRatio === 1 || pixelRatio === nativeRatio) && boundedNativeViewport;
    const coverageEligible = integralViewport(width, height);
    const safari = supportedSafari272();
    const macSafari = safari && navigator.platform.startsWith("Mac");
    const safariGradient = safari && /linear-gradient\(/i.test(source);
    const roundedCandidate = macSafari && eligible && boundedNativeViewport && [1, 2].includes(nativeRatio) && pixelRatio === nativeRatio && /border-(?:top|bottom)-(?:left|right)-radius/i.test(source);
    const polygonCandidate = macSafari && eligible && coverageEligible && boundedNativeViewport && pixelRatio === nativeRatio && /clip-path%3a(?:%20)*polygon\(/i.test(source);
    const touchCallout = safari && (safariGradient || densityEligible || roundedCandidate || polygonCandidate) && CSS.supports("-webkit-touch-callout", "none");
    const desktopSafariGradient = safariGradient && !touchCallout;
    const roundedReadback = roundedCandidate && !touchCallout;
    const transparentDensity = macSafari && !touchCallout && nativeRatio === 2 && pixelRatio === nativeRatio && densityEligible;
    const gradientCandidate = safariGradient && (desktopSafariGradient || /repeating-linear-gradient\(/i.test(source)) && !(pixelRatio === 3 && nativeRatio === 3 && touchCallout);
    const needsViewport = coverageEligible && (opaqueBackgroundPossible || densityEligible || roundedReadback || videoRaster || firefoxVideoFrame || svgShapeReadback);
    const svg = needsViewport || gradientCandidate || fillScaledViewport || videoViewport ? parseSnapshot(source) : void 0;
    const layerContents = svg && (embeddedImagePhase === null || embeddedImagePhase === void 0 ? void 0 : embeddedImagePhase.pictureLayer) && transparentDensity && svg.children.length === 1 && !svg.querySelector("style, link") ? viewportContents(svg, width, height) : void 0;
    const pictureLayer = layerContents && (embeddedImagePhase === null || embeddedImagePhase === void 0 ? void 0 : embeddedImagePhase.pictureLayer) && frozenPictureLayer(layerContents.root, width, height, nativeRatio, embeddedImagePhase.pictureLayer);
    const boundedPhase = (phase2) => phase2 && fitsNativeViewport(nativeWidth + (phase2.x ? 2 : 0), nativeHeight + (phase2.y ? 2 : 0));
    const scaleViewport = (svg2, foreign, root, phase2) => {
      const rasterWidth = nativeWidth + ((phase2 === null || phase2 === void 0 ? void 0 : phase2.x) ? 2 : 0);
      const rasterHeight = nativeHeight + ((phase2 === null || phase2 === void 0 ? void 0 : phase2.y) ? 2 : 0);
      svg2.setAttribute("width", String(rasterWidth));
      svg2.setAttribute("height", String(rasterHeight));
      svg2.setAttribute("viewBox", `0 0 ${rasterWidth} ${rasterHeight}`);
      svg2.setAttribute("preserveAspectRatio", "none");
      foreign.setAttribute("width", String(rasterWidth));
      foreign.setAttribute("height", String(rasterHeight));
      if (phase2) {
        root.style.setProperty("margin-left", `${phase2.x / nativeRatio}px`);
        root.style.setProperty("margin-top", `${phase2.y / nativeRatio}px`);
      }
      root.style.setProperty("zoom", String(nativeRatio));
      const serialized = serialize(svg2);
      if (phase2)
        denseCrop = { x: Math.round(phase2.x), y: Math.round(phase2.y) };
      return serialized;
    };
    const denseShape = svgShapeReadback && (svgShapeReadback.svgShapeViewport || svgShapeReadback.x !== 0 || svgShapeReadback.y !== 0);
    const shapeViewport = svg && svgShapeReadback && eligible && pixelRatio === nativeRatio && (!denseShape || nativeRatio === 2 && coverageEligible) && boundedPhase(svgShapeReadback) ? patternShapeViewport(svg, width, height, svgShapeReadback.svgShapeTransform) : void 0;
    let readFrequently = !!svg && (!!shapeViewport || gradientCandidate && hasLinearGradientBackground(svg, desktopSafariGradient) || !!(embeddedImagePhase === null || embeddedImagePhase === void 0 ? void 0 : embeddedImagePhase.alignedPicture) && macSafari && !touchCallout && densityEligible && pixelRatio === nativeRatio && canReadbackIsolatedPicture(svg, width, height, nativeRatio, embeddedImagePhase.alignedPicture));
    if (!readFrequently && polygonCandidate && !touchCallout) {
      const polygonSVG = svg !== null && svg !== void 0 ? svg : parseSnapshot(source);
      if ((polygonSVG === null || polygonSVG === void 0 ? void 0 : polygonSVG.children.length) === 1 && !polygonSVG.querySelector("style, link")) {
        const contents = viewportContents(polygonSVG, width, height);
        readFrequently = !!contents && hasSolidPolygonClip(contents.root);
      }
    }
    const opaque = inspectOpaqueSnapshot(coverageEligible ? svg : void 0, width, height, eligible || videoEligible ? (svg2, root, rulesSafe, densityRulesSafe, transparent2, videoFrame) => {
      if (!eligible && !videoFrame)
        return;
      if (transparent2 && roundedReadback && !readFrequently && !svg2.querySelector("style") && hasRoundedSolidFills(root))
        readFrequently = true;
      if (!videoFrame && !transparent2 && normalizeInsetShadows(svg2, root, rulesSafe)) {
        normalizeRaster = true;
        return;
      }
      if (!densityEligible || transparent2 && !transparentDensity || !canScaleSnapshot(root, densityRulesSafe, transparent2, videoFrame))
        return;
      const phase2 = videoFrame && (videoRaster === null || videoRaster === void 0 ? void 0 : videoRaster.phase);
      if (phase2 && !boundedPhase(phase2))
        return;
      if (videoFrame && videoRaster) {
        videoFrame.setAttribute("src", videoRaster.bitmap);
        videoFrame.style.setProperty("object-fit", "fill");
        videoFrame.style.setProperty("object-position", "50% 50%");
      }
      denseSource = scaleViewport(svg2, svg2.querySelector("foreignObject"), root, phase2);
    } : void 0, densityEligible, transparentDensity || roundedReadback, transparentDensity && videoEligible ? videoRaster : void 0);
    if (svg && shapeViewport && denseShape && svgShapeReadback) {
      denseSource = scaleViewport(svg, shapeViewport.foreign, shapeViewport.root, svgShapeReadback);
      denseCrop = {
        x: Math.floor(svgShapeReadback.x),
        y: Math.floor(svgShapeReadback.y)
      };
    }
    if (svg && coverageEligible && !denseSource && eligible && densityEligible && pixelRatio === nativeRatio && macSafari && !touchCallout && !fillScaledViewport && !videoViewport && svg.children.length === 1) {
      const contents = viewportContents(svg, width, height);
      const autoImage = (embeddedImagePhase === null || embeddedImagePhase === void 0 ? void 0 : embeddedImagePhase.alignedAutoImage) && nativeRatio === 2 ? contents === null || contents === void 0 ? void 0 : contents.root.firstElementChild : null;
      const automatic = contents && autoImage && coversViewport(contents.root, width, height, true) && denseAutoImage(contents.root, autoImage, nativeRatio, embeddedImagePhase === null || embeddedImagePhase === void 0 ? void 0 : embeddedImagePhase.autoObjectPosition);
      if (contents && autoImage && automatic) {
        autoImage.setAttribute("srcset", automatic.srcset.replace(/;base64,/i, ";hti-device-grid=1;base64,"));
        if (automatic.rasterPosition)
          autoImage.style.setProperty("object-position", automatic.rasterPosition);
        denseSource = scaleViewport(svg, contents.foreign, contents.root);
        if (automatic.downsample)
          denseImageSmoothingQuality = "high";
      } else if (contents && canScaleEmbeddedImage(contents.root) && opaqueColor2(contents.root.style.backgroundColor) && coversViewport(contents.root, width, height)) {
        const bitmapSource = contents.root.getAttribute("src");
        contents.root.setAttribute("src", bitmapSource.replace(/;base64,/i, ";hti-device-grid=1;base64,"));
        denseSource = scaleViewport(svg, contents.foreign, contents.root, boundedPhase(embeddedImagePhase) ? embeddedImagePhase : void 0);
      }
    }
    if (svg && (fillScaledViewport || videoViewport) && hasDefaultViewport(svg, width, height)) {
      if (videoViewport) {
        svg.setAttribute("width", String(videoViewport.width));
        svg.setAttribute("height", String(videoViewport.height));
        svg.setAttribute("viewBox", `0 0 ${videoViewport.width} ${videoViewport.height}`);
        appliedVideoViewport = videoViewport;
      }
      if (fillScaledViewport) {
        svg.setAttribute("preserveAspectRatio", "none");
      }
      normalizeRaster = true;
    }
    if (svg && ((videoRaster === null || videoRaster === void 0 ? void 0 : videoRaster.nativeCrop) || (videoRaster === null || videoRaster === void 0 ? void 0 : videoRaster.intrinsicReadback)) && pixelRatio === nativeRatio && pixelRatio === (videoRaster.intrinsicReadback ? 3 : 1) && sameDimensions && !normalizeRaster && !fillScaledViewport && !videoViewport && !svg.querySelector("style, link")) {
      const contents = viewportContents(svg, width, height);
      const videoFrame = contents && matchVideoRaster(contents.root, videoRaster);
      if (contents && videoFrame && canReframeVideoSnapshot(contents.root, videoFrame, videoRaster.intrinsicReadback)) {
        if (videoRaster.upsampledContain) {
          normalizeRaster = reframeUpsampledContain(svg, contents, videoFrame, videoRaster, width, height);
          videoReadback = normalizeRaster;
        } else {
          videoFrame.setAttribute("src", videoRaster.bitmap);
          if (!videoRaster.intrinsicReadback) {
            videoFrame.style.setProperty("object-fit", "fill");
            videoFrame.style.setProperty("object-position", "50% 50%");
          }
          videoReadback = !!videoRaster.intrinsicReadback;
          normalizeRaster = true;
        }
      }
    }
    if (svg && firefoxVideoFrame && !normalizeRaster && !fillScaledViewport && !videoViewport && document.visibilityState === "visible" && window.devicePixelRatio === pixelRatio) {
      try {
        normalizeRaster = reframeFirefoxVideo(svg, firefoxVideoFrame, width, height);
      } catch (_a) {
      }
    }
    if (svg && (fractionalFixed === null || fractionalFixed === void 0 ? void 0 : fractionalFixed.size) && safari && !macSafari && nativeRatio === 3 && pixelRatio === 3 && sameDimensions && boundedNativeViewport) {
      try {
        if (foldFractionalFixed(svg, fractionalFixed, width, height)) {
          normalizeRaster = true;
          readFrequently = false;
        }
      } catch (_b) {
      }
    }
    if (svg && normalizeRaster) {
      try {
        rasterSource = serialize(svg);
        if (videoReadback)
          readFrequently = true;
      } catch (_c) {
        appliedVideoViewport = void 0;
      }
    }
    return Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({ source: rasterSource, opaque }, appliedVideoViewport ? { videoViewport: appliedVideoViewport } : {}), readFrequently ? { readFrequently } : {}), denseSource ? { denseSource } : {}), denseImageSmoothingQuality ? { denseImageSmoothingQuality } : {}), denseCrop ? { denseCrop } : {}), pictureLayer ? { pictureLayer } : {});
  }

  // node_modules/html-to-image/es/chromium-scrollbar-thumb.js
  var scrollbar = "::-webkit-scrollbar";
  var scrollportSelector = ":root > foreignObject > :first-child > :first-child";
  var partSelector = /^([#.][\w-]+)?::-webkit-scrollbar(-track|-thumb)?$/;
  var opaqueColor3 = /^rgb\(\d+, \d+, \d+\)$/;
  var pixels4 = /^\d+(?:\.\d+)?px$/;
  var trackShadow = /^rgba?\([^()]+\)(?: -?\d+(?:\.\d+)?px){4}(?: inset)?$/;
  var radiusProperties = [
    "border-top-left-radius",
    "border-top-right-radius",
    "border-bottom-left-radius",
    "border-bottom-right-radius"
  ];
  function hasStaticScrollbarStyles(panel, partCount = 3) {
    const parts2 = /* @__PURE__ */ new Set();
    const sheets = Array.from(document.styleSheets).concat(document.adoptedStyleSheets);
    return sheets.every((sheet) => Array.from(sheet.cssRules).every((rule) => {
      if (!(rule instanceof CSSStyleRule) || rule.cssRules.length)
        return false;
      const { selectorText } = rule;
      if (selectorText.includes("::") && selectorText.includes("\\"))
        return false;
      if (!selectorText.toLowerCase().includes(scrollbar))
        return true;
      const match = partSelector.exec(selectorText);
      if (!match)
        return false;
      const [, prefix, part = ""] = match;
      if (prefix && !panel.matches(prefix))
        return true;
      const length = part === "-thumb" ? "height" : part ? "" : "width";
      if (Array.from(rule.style).some((name) => rule.style.getPropertyPriority(name) || name !== length && !name.startsWith("background-") && !((part === "-thumb" || part === "-track") && radiusProperties.includes(name)) && !(part === "-track" && name === "box-shadow")))
        return false;
      parts2.add(part);
      return true;
    })) && parts2.size === partCount;
  }
  function readDefaultScrollbar(root, frameWidth, frameHeight) {
    if (!document.hasFocus())
      return;
    const candidates2 = [
      root,
      ...Array.from(root.querySelectorAll('[style*="overflow" i]'))
    ];
    const scrollable = ["auto", "scroll"];
    let panel;
    for (let index = 0; index < candidates2.length; index += 1) {
      const element = candidates2[index];
      if (!(element instanceof HTMLElement) || ![element.style.overflowX, element.style.overflowY].some((value2) => scrollable.includes(value2)))
        continue;
      const style2 = getComputedStyle(element);
      const vertical = scrollable.includes(style2.overflowY) && element.scrollHeight > element.clientHeight && element.offsetWidth > element.clientWidth;
      const horizontal = scrollable.includes(style2.overflowX) && element.scrollWidth > element.clientWidth && element.offsetHeight > element.clientHeight;
      if (!vertical && !horizontal)
        continue;
      if (panel)
        return;
      panel = element;
    }
    if (!panel || panel.childElementCount || panel.matches(":hover, :active") || panel.assignedSlot || panel.getRootNode() !== document || panel.clientLeft || panel.clientTop || panel.offsetHeight !== panel.clientHeight || panel.scrollWidth !== panel.clientWidth)
      return;
    const style = getComputedStyle(panel);
    if (style.appearance !== "none" || style.borderWidth !== "0px" || style.direction !== "ltr" || style.visibility !== "visible" || style.writingMode !== "horizontal-tb" || style.resize !== "none" || style.zoom !== "1" || style.scrollbarWidth !== "auto" || style.scrollbarColor !== "auto" || style.scrollbarGutter !== "auto" || !hasStaticScrollbarStyles(panel, 0))
      return;
    for (let element = panel; element; element = element.parentElement) {
      const computed = getComputedStyle(element);
      if (element.assignedSlot || [
        computed.transform,
        computed.translate,
        computed.rotate,
        computed.scale,
        computed.perspective,
        computed.offsetPath
      ].some((value2) => value2 !== "none") || computed.zoom !== "1")
        return;
    }
    const rect = panel.getBoundingClientRect();
    const frame = root.getBoundingClientRect();
    const width = panel.offsetWidth - panel.clientWidth;
    const { height } = rect;
    const left = rect.right - frame.left - width;
    const top = rect.top - frame.top;
    if (![frame.left, frame.top, rect.left, left, top, width, height].every(Number.isInteger) || left < 0 || top < 0 || left + width > frameWidth || top + height > frameHeight)
      return;
    return { kind: "default-readback", left, top, width, height };
  }
  function canIsolateScrollbar(node, style) {
    return style.transform === "none" && style.translate === "none" && style.rotate === "none" && style.scale === "none" && style.filter === "none" && style.backdropFilter === "none" && style.mixBlendMode === "normal" && style.clipPath === "none" && style.maskImage === "none" && style.opacity === "1" && style.visibility === "visible" && style.borderWidth === "0px" && radiusProperties.every((name) => style.getPropertyValue(name) === "0px") && ["::before", "::after"].every((part) => ["none", "normal"].includes(getComputedStyle(node, part).content)) && Array.from(node.childNodes).every((child) => {
      var _a;
      return child.nodeType !== Node.TEXT_NODE || !((_a = child.textContent) === null || _a === void 0 ? void 0 : _a.trim());
    });
  }
  function readChromiumThumb(root, width, height) {
    var _a;
    try {
      const chrome = /Chrome\/(156|159)\./.exec(navigator.userAgent);
      if (!chrome || !navigator.platform.startsWith("Mac") || devicePixelRatio !== 1 || ((_a = window.visualViewport) === null || _a === void 0 ? void 0 : _a.scale) !== 1 || matchMedia("(forced-colors: active)").matches || root.getRootNode() !== document)
        return;
      if (chrome[1] === "159")
        return readDefaultScrollbar(root, width, height);
      if (root.childElementCount !== 1)
        return;
      const panel = root.firstElementChild;
      if (!(panel instanceof HTMLDivElement) || panel.childElementCount !== 1 || panel.matches(":hover, :active") || panel.offsetWidth !== width || panel.clientHeight !== height || panel.scrollWidth !== panel.clientWidth || panel.scrollHeight <= height)
        return;
      const rect = panel.getBoundingClientRect();
      const rootRect = root.getBoundingClientRect();
      const content = panel.firstElementChild.getBoundingClientRect();
      const style = getComputedStyle(panel);
      if (![rect.x, rect.y, rect.width, rect.height].every(Number.isInteger) || rect.width !== width || rect.height !== height || rect.x !== rootRect.x || rect.y !== rootRect.y || rect.width !== rootRect.width || rect.height !== rootRect.height || content.height !== panel.scrollHeight || content.y + panel.scrollTop !== rect.top || style.transform !== "none" || style.zoom !== "1" || style.writingMode !== "horizontal-tb" || style.direction !== "ltr" || style.scrollbarColor !== "auto" || style.scrollbarWidth !== "auto" || style.scrollbarGutter !== "auto" || style.resize !== "none" || !["auto", "scroll"].includes(style.overflowY) || !hasStaticScrollbarStyles(panel))
        return;
      const bar = getComputedStyle(panel, scrollbar);
      const track = getComputedStyle(panel, `${scrollbar}-track`);
      const thumb = getComputedStyle(panel, `${scrollbar}-thumb`);
      const gutterWidth = width - panel.clientWidth;
      const auto = thumb.height === "auto";
      if (gutterWidth <= 0 || Math.trunc(parseFloat(bar.width)) !== gutterWidth || !opaqueColor3.test(thumb.backgroundColor) || track.backgroundImage !== "none" || thumb.backgroundImage !== "none" || track.backgroundClip !== "border-box" || thumb.backgroundClip !== "border-box" || !auto && !pixels4.test(thumb.height) || !pixels4.test(thumb.borderTopLeftRadius) || !radiusProperties.every((name) => thumb.getPropertyValue(name) === thumb.borderTopLeftRadius))
        return;
      if (track.boxShadow !== "none") {
        if (splitCssList(track.boxShadow).some((shadow) => !trackShadow.test(shadow)) || bar.backgroundColor !== "rgba(0, 0, 0, 0)" || bar.backgroundImage !== "none" || !canIsolateScrollbar(root, getComputedStyle(root)) || !canIsolateScrollbar(panel, style))
          return;
        return {
          kind: "track-shadow",
          width: gutterWidth,
          frameWidth: width,
          height
        };
      }
      if (!opaqueColor3.test(track.backgroundColor) || radiusProperties.some((name) => track.getPropertyValue(name) !== "0px"))
        return;
      const naturalHeight = Math.round(Math.fround(Math.fround(height / panel.scrollHeight) * height));
      const thumbHeight = auto ? naturalHeight : Math.trunc(parseFloat(thumb.height));
      const radius = Math.min(parseFloat(thumb.borderTopLeftRadius), gutterWidth / 2);
      if (!auto && thumbHeight <= naturalHeight || thumbHeight >= height || !radius)
        return;
      return {
        kind: "solid",
        width: gutterWidth,
        height: thumbHeight,
        autoTrackHeight: auto ? height : void 0,
        radius,
        trackColor: track.backgroundColor,
        thumbColor: thumb.backgroundColor
      };
    } catch (_b) {
      return void 0;
    }
  }
  async function readAutomaticMinimum(width, options) {
    const track = 64;
    const imageWidth = width + 1;
    const id = uuid();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${imageWidth}" height="${track}" data-hti-scrollbar-minimum=""><foreignObject width="${imageWidth}" height="${track}"><div xmlns="http://www.w3.org/1999/xhtml" id="${id}" style="width:${imageWidth}px;height:${track}px;overflow-y:scroll;overflow-x:hidden;background:white"><style>#${id}${scrollbar}{width:${width}px}#${id}${scrollbar}-track{background:white}#${id}${scrollbar}-thumb{background:red;border-radius:0}</style><div style="height:16384px"/></div></foreignObject></svg>`;
    const probe = await createImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`, options);
    if (readDOMProperty(probe, "naturalWidth") !== imageWidth || readDOMProperty(probe, "naturalHeight") !== track)
      return 0;
    const canvas = readDOMMethod(document, "createElement")("canvas");
    writeDOMProperty(canvas, "width", imageWidth);
    writeDOMProperty(canvas, "height", track);
    const context = readDOMMethod(canvas, "getContext")("2d", {
      willReadFrequently: true
    });
    if (!context)
      return 0;
    readDOMMethod(context, "drawImage")(probe, 0, 0);
    const { data } = readDOMMethod(context, "getImageData")(1, 0, width, track);
    const stride = width * 4;
    let minimum = 0;
    for (let y = 0; y < track; y += 1) {
      const start = y * stride;
      const shade = data[start + 1];
      if (shade !== 0 && shade !== 255)
        return 0;
      for (let i = start; i < start + stride; i += 4) {
        if (data[i] !== 255 || data[i + 1] !== shade || data[i + 2] !== shade || data[i + 3] !== 255)
          return 0;
      }
      if (shade === 0) {
        if (minimum !== y)
          return 0;
        minimum += 1;
      }
    }
    return minimum < track ? minimum : 0;
  }
  async function rasterShadowScrollbar(source, bar, options) {
    const encoded = source.slice(source.indexOf(",") + 1);
    const doc = new DOMParser().parseFromString(decodeURIComponent(encoded), "image/svg+xml");
    const svg = doc.documentElement;
    const foreign = svg.querySelector("foreignObject");
    const root = foreign === null || foreign === void 0 ? void 0 : foreign.firstElementChild;
    const panel = root === null || root === void 0 ? void 0 : root.firstElementChild;
    const content = panel === null || panel === void 0 ? void 0 : panel.firstElementChild;
    if (!foreign || !(root === null || root === void 0 ? void 0 : root.style) || !(panel === null || panel === void 0 ? void 0 : panel.style) || !(content === null || content === void 0 ? void 0 : content.style))
      return;
    const { width, height, frameWidth } = bar;
    svg.setAttribute("data-hti-scrollbar-group", "");
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    svg.setAttribute("viewBox", `${frameWidth - width} 0 ${width} ${height}`);
    foreign.setAttribute("width", String(frameWidth));
    foreign.setAttribute("height", String(height));
    [root, panel].forEach((box) => {
      box.style.setProperty("background", "none", "important");
      box.style.setProperty("box-shadow", "none", "important");
      box.style.setProperty("outline", "none", "important");
    });
    content.style.setProperty("opacity", "0", "important");
    const image = await createImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`, options);
    if (readDOMProperty(image, "naturalWidth") !== width || readDOMProperty(image, "naturalHeight") !== height)
      return;
    const canvas = readDOMMethod(document, "createElement")("canvas");
    writeDOMProperty(canvas, "width", width);
    writeDOMProperty(canvas, "height", height);
    const context = readDOMMethod(canvas, "getContext")("2d");
    if (!context)
      return;
    readDOMMethod(context, "drawImage")(image, 0, 0);
    const { data } = readDOMMethod(context, "getImageData")(0, 0, width, height);
    if (!data.some((channel2, index) => index % 4 === 3 && channel2 !== 0))
      return;
    const url = readDOMMethod(canvas, "toDataURL")("image/png");
    if (!url.startsWith("data:image/png;"))
      return;
    const selector3 = scrollportSelector + scrollbar;
    return `${selector3}-track{box-shadow:none!important;border-radius:0!important;background:transparent url("${url}") 0 0/${width}px ${height}px no-repeat!important}${selector3}-thumb{background:transparent!important}`;
  }
  async function rasterWithChromiumThumb(source, thumb, options) {
    const end = encodeURIComponent("</svg>");
    if (!source.endsWith(end))
      return source;
    try {
      if (thumb.kind === "track-shadow") {
        const rule2 = await rasterShadowScrollbar(source, thumb, options);
        return rule2 ? source.slice(0, -end.length) + encodeURIComponent(`<style>${rule2}</style>`) + end : source;
      }
      const { width, autoTrackHeight, trackColor, thumbColor } = thumb;
      let { height } = thumb;
      if (autoTrackHeight !== void 0) {
        const minimum = await readAutomaticMinimum(width, options);
        if (!minimum)
          return source;
        height = Math.max(height, minimum);
        if (height >= autoTrackHeight)
          return source;
      }
      const radius = Math.min(thumb.radius, height / 2);
      const canvas = readDOMMethod(document, "createElement")("canvas");
      writeDOMProperty(canvas, "width", width);
      writeDOMProperty(canvas, "height", height);
      const context = readDOMMethod(canvas, "getContext")("2d");
      if (!context)
        return source;
      writeDOMProperty(context, "fillStyle", trackColor);
      readDOMMethod(context, "fillRect")(0, 0, width, height);
      writeDOMProperty(context, "fillStyle", thumbColor);
      readDOMMethod(context, "beginPath")();
      readDOMMethod(context, "roundRect")(0, 0, width, height, radius);
      readDOMMethod(context, "fill")();
      const url = readDOMMethod(canvas, "toDataURL")("image/png");
      if (!url.startsWith("data:image/png;"))
        return source;
      const rule = `${scrollportSelector}${scrollbar}-thumb{border-radius:0!important;background:transparent url("${url}") 0 0/${width}px ${height}px no-repeat!important}`;
      return source.slice(0, -end.length) + encodeURIComponent(`<style>${rule}</style>`) + end;
    } catch (_a) {
      return source;
    }
  }
  function replaceDefaultScrollbar(context, image, area) {
    try {
      const { left, top, width, height } = area;
      const canvas = readDOMMethod(document, "createElement")("canvas");
      writeDOMProperty(canvas, "width", width);
      writeDOMProperty(canvas, "height", height);
      const reader = readDOMMethod(canvas, "getContext")("2d", {
        willReadFrequently: true
      });
      if (!reader)
        return;
      readDOMMethod(reader, "drawImage")(image, -left, -top);
      const pixels5 = readDOMMethod(reader, "getImageData")(0, 0, width, height);
      if (pixels5.data.every((channel2, index) => index % 4 !== 3 || channel2 === 255))
        readDOMMethod(context, "putImageData")(pixels5, left, top);
    } catch (_a) {
    }
  }

  // node_modules/html-to-image/es/capture-raster.js
  function getContext(canvas, opaque = false, readFrequently = false) {
    const getCanvasContext = readDOMMethod(canvas, "getContext");
    const context = opaque || readFrequently ? getCanvasContext("2d", { alpha: !opaque, willReadFrequently: true }) : getCanvasContext("2d");
    if (!context)
      throw new Error("A 2D canvas context is not available");
    return context;
  }
  function webKitBackgroundAttempts(root) {
    const seen = /* @__PURE__ */ new Set();
    let attempts = 1;
    const inspectBackground = (node) => {
      const style = readDOMProperty(node, "style");
      const background = readDOMProperty(style, "backgroundImage");
      if (!/data:image\/(?:jpeg|png);base64,/i.test(background))
        return false;
      rewriteSVGStyleURLs(background, (url) => {
        if (attempts === 3 || seen.has(url))
          return void 0;
        seen.add(url);
        const source = url.replace(/^data:image\/(?:jpeg|png);base64,/i, (prefix) => prefix.toLowerCase());
        const size = staticBitmapSize(source);
        if (size && size.width * size.height * 4 > 500 * 1024)
          attempts = Math.max(attempts, source.startsWith("data:image/png;") ? 3 : 2);
        return void 0;
      });
      return attempts === 3;
    };
    if (inspectBackground(root))
      return 3;
    const descendants = copyDOMCollection(readDOMMethod(root, "querySelectorAll")('[style*="data:image/" i]'));
    return descendants.some(inspectBackground) ? 3 : attempts;
  }
  function getStabilizationAttempts(root, explicitAttempts) {
    if (explicitAttempts != null)
      return explicitAttempts;
    if (!/\bFirefox\/117\./.test(navigator.userAgent)) {
      return supportedSafari272() && navigator.platform.startsWith("Mac") && !CSS.supports("-webkit-touch-callout", "none") ? webKitBackgroundAttempts(root) : 1;
    }
    const usesSVGBackground = (element) => /url\(\s*['"]?data:image\/svg\+xml[;,]/i.test(readDOMProperty(readDOMProperty(element, "style"), "backgroundImage"));
    const candidates2 = readDOMMethod(root, "querySelectorAll")('[style*="data:image/svg+xml" i]');
    return usesSVGBackground(root) || copyDOMCollection(candidates2).some(usesSVGBackground) ? 2 : 1;
  }
  var linearDownscale;
  function usesLinearDownscale() {
    if (linearDownscale != null)
      return linearDownscale;
    const create = readDOMMethod(document, "createElement");
    const pattern = create("canvas");
    pattern.width = pattern.height = 4;
    const source = getContext(pattern, false, true);
    source.fillRect(0, 0, 4, 4);
    source.fillStyle = "#808080";
    source.fillRect(1, 0, 2, 4);
    const strip = create("canvas");
    strip.width = 2;
    strip.height = 1;
    const sample = getContext(strip, false, true);
    sample.imageSmoothingQuality = "medium";
    sample.drawImage(pattern, 0, 0, 1, 1);
    sample.imageSmoothingQuality = "high";
    sample.drawImage(pattern, 1, 0, 1, 1);
    const { data } = sample.getImageData(0, 0, 2, 1);
    linearDownscale = data[0] === 128 && data[4] === 144;
    return linearDownscale;
  }
  async function drawBitmapBackground(source, width, height, options, task, downscaleOnly) {
    const bitmap = plainBitmapBackground(source, width, height, downscaleOnly);
    if (!bitmap)
      return;
    try {
      const image = await createImage(bitmap.url, options);
      task.check();
      if (readDOMProperty(image, "naturalWidth") !== bitmap.width || readDOMProperty(image, "naturalHeight") !== bitmap.height)
        return;
      const canvas = readDOMMethod(document, "createElement")("canvas");
      writeDOMProperty(canvas, "width", width);
      writeDOMProperty(canvas, "height", height);
      const ctx = getContext(canvas, false, !!bitmap.crop);
      if (bitmap.crop) {
        if (!("imageSmoothingQuality" in ctx))
          return;
        ctx.imageSmoothingQuality = "high";
        if (ctx.imageSmoothingQuality !== "high")
          return;
        if (usesLinearDownscale()) {
          ctx.imageSmoothingQuality = "medium";
          if (ctx.imageSmoothingQuality !== "medium")
            return;
        }
        ctx.drawImage(image, 0, 0, bitmap.crop.width, bitmap.crop.height, 0, 0, width, height);
      } else {
        ctx.drawImage(image, 0, 0);
      }
      const { data } = ctx.getImageData(0, 0, width, height);
      for (let i = 3; i < data.length; i += 4) {
        if (data[i] !== 255)
          return;
      }
      const style = readDOMProperty(canvas, "style");
      writeDOMProperty(style, "width", `${width}px`);
      writeDOMProperty(style, "height", `${height}px`);
      return canvas;
    } catch (_a) {
      task.check();
      return void 0;
    }
  }
  function regionPixels(region, width, height, outputWidth, outputHeight) {
    if (!region || typeof region !== "object" || width <= 0 || height <= 0 || outputWidth <= 0 || outputHeight <= 0)
      throw new RangeError("Canvas region must be inside the capture");
    const { x, y, width: regionWidth, height: regionHeight } = region;
    if (![x, y, regionWidth, regionHeight].every(Number.isFinite) || x < 0 || y < 0 || regionWidth <= 0 || regionHeight <= 0 || x > width || y > height || regionWidth > width - x || regionHeight > height - y)
      throw new RangeError("Canvas region must be inside the capture");
    const right = x + regionWidth;
    const bottom = y + regionHeight;
    const left = Math.floor(x * outputWidth / width);
    const top = Math.floor(y * outputHeight / height);
    const pixelWidth = Math.min(outputWidth, Math.ceil(right * outputWidth / width)) - left;
    const pixelHeight = Math.min(outputHeight, Math.ceil(bottom * outputHeight / height)) - top;
    if (![left, top, pixelWidth, pixelHeight].every(Number.isSafeInteger) || pixelWidth <= 0 || pixelHeight <= 0)
      throw new RangeError("Canvas region must contain output pixels");
    return { left, top, width: pixelWidth, height: pixelHeight };
  }
  function createCaptureRaster(snapshot, options, task) {
    const { width, height, opaqueBackgroundPossible, canvasWidth, canvasHeight, pixelRatio, nativeRatio, stabilizationAttempts: attempts, embeddedImagePhase, svgShapeReadback, legacyVideoViewport, insetScrollbarShadow, chromiumThumb } = snapshot;
    let solidBands = snapshot.solidBands;
    const regionRequiresFullRaster = !solidBands;
    let videoRaster = snapshot.videoRaster;
    let firefoxVideoFrame = snapshot.firefoxVideoFrame;
    let fractionalFixed = snapshot.fractionalFixed;
    let raster;
    const render = (serialized) => {
      task.check();
      if (!raster) {
        raster = (async () => {
          var _a, _b;
          task.stage("render");
          if (!width || !height || !canvasWidth || !canvasHeight) {
            throw new Error("Cannot rasterize a zero-sized capture");
          }
          const source = chromiumThumb && chromiumThumb.kind !== "default-readback" ? await rasterWithChromiumThumb(serialized, chromiumThumb, options) : serialized;
          task.check();
          let canvas = readDOMMethod(document, "createElement")("canvas");
          writeDOMProperty(canvas, "width", canvasWidth * pixelRatio);
          writeDOMProperty(canvas, "height", canvasHeight * pixelRatio);
          const inputWidth = readDOMProperty(canvas, "width");
          const inputHeight = readDOMProperty(canvas, "height");
          if (!options.skipAutoScale)
            checkCanvasDimensions(canvas);
          const outputWidth = readDOMProperty(canvas, "width");
          const outputHeight = readDOMProperty(canvas, "height");
          const autoScaled = outputWidth !== inputWidth || outputHeight !== inputHeight;
          if (autoScaled) {
            task.warn(Object.freeze({
              code: "canvas-auto-scaled",
              resource: "canvas",
              message: `Canvas scaled from ${inputWidth}\xD7${inputHeight} to ${outputWidth}\xD7${outputHeight}`,
              requestedWidth: inputWidth,
              requestedHeight: inputHeight,
              actualWidth: outputWidth,
              actualHeight: outputHeight
            }));
            task.check();
          }
          const isolatedBitmap2 = snapshot.isolatedBitmapCandidate && !autoScaled && !legacyVideoViewport;
          const downscaleOnly = nativeRatio === 2 && attempts === 2 && !!snapshot.fixedBitmapWidth && !snapshot.naturalSecondLayer && source === serialized;
          if (isolatedBitmap2 && (nativeRatio === 1 || downscaleOnly)) {
            const direct = await drawBitmapBackground(source, width, height, options, task, downscaleOnly);
            task.check();
            if (direct) {
              return {
                canvas: direct,
                requestedWidth: inputWidth,
                requestedHeight: inputHeight
              };
            }
          }
          let videoViewport;
          if (legacyVideoViewport) {
            if (!autoScaled) {
              videoViewport = {
                width: Math.ceil(width),
                height: Math.ceil(height)
              };
            } else if ([legacyVideoViewport.width, legacyVideoViewport.height].every((size) => size > 0 && Number.isInteger(size))) {
              videoViewport = legacyVideoViewport;
            }
          }
          const rasterWidth = (_a = videoViewport === null || videoViewport === void 0 ? void 0 : videoViewport.width) !== null && _a !== void 0 ? _a : width;
          const rasterHeight = (_b = videoViewport === null || videoViewport === void 0 ? void 0 : videoViewport.height) !== null && _b !== void 0 ? _b : height;
          const fillScaledViewport = autoScaled && outputWidth > 0 && outputHeight > 0 && canvasWidth * height === canvasHeight * width && outputWidth * rasterHeight !== outputHeight * rasterWidth;
          const prepared = prepareRasterSnapshot(source, width, height, pixelRatio, canvasWidth, canvasHeight, nativeRatio, fillScaledViewport, videoViewport, autoScaled ? void 0 : videoRaster, autoScaled ? void 0 : firefoxVideoFrame, autoScaled ? void 0 : embeddedImagePhase, autoScaled ? void 0 : svgShapeReadback, opaqueBackgroundPossible, autoScaled ? void 0 : fractionalFixed);
          videoRaster = void 0;
          firefoxVideoFrame = void 0;
          fractionalFixed = void 0;
          const rasterSource = prepared.denseSource && await useWebKitGrid(nativeRatio) === true ? prepared.denseSource : prepared.source;
          const denseCrop = rasterSource === prepared.denseSource ? prepared.denseCrop : void 0;
          const useScrollbarReadback = insetScrollbarShadow && supportsScrollbarReadback() && !options.backgroundColor && rasterSource === source && canvasWidth === width && canvasHeight === height && [1, 2, 3].includes(pixelRatio) && [width, height].every((dimension) => Number.isInteger(dimension)) && width * pixelRatio <= 2048 && height * pixelRatio <= 2048 && width * height * pixelRatio * pixelRatio <= 1024 * 1024;
          const firstSource = isolatedBitmap2 && nativeRatio === 2 && attempts === 2 && rasterSource === serialized ? firstJPEGPass(rasterSource, width, height, snapshot.naturalSecondLayer) : void 0;
          task.check();
          for (let attempt = 0; attempt < attempts; attempt += 1) {
            const renderSource = attempt ? rasterSource.replace(",", `,${encodeURIComponent(`<!-- html-to-image retry ${uuid()} -->`)}`) : firstSource !== null && firstSource !== void 0 ? firstSource : rasterSource;
            const image = await createImage(renderSource, options, void 0, attempt === 0 && firstSource ? rasterSource : void 0);
            task.check();
            if (attempt) {
              canvas = readDOMMethod(document, "createElement")("canvas");
              writeDOMProperty(canvas, "width", outputWidth);
              writeDOMProperty(canvas, "height", outputHeight);
            }
            writeDOMProperty(readDOMProperty(canvas, "style"), "width", `${canvasWidth}px`);
            writeDOMProperty(readDOMProperty(canvas, "style"), "height", `${canvasHeight}px`);
            const ctx = getContext(canvas, prepared.opaque, prepared.readFrequently || !prepared.opaque && rasterSource === prepared.denseSource);
            if (rasterSource === prepared.denseSource && prepared.denseImageSmoothingQuality)
              ctx.imageSmoothingQuality = prepared.denseImageSmoothingQuality;
            if (options.backgroundColor) {
              ctx.fillStyle = options.backgroundColor;
              ctx.fillRect(0, 0, readDOMProperty(canvas, "width"), readDOMProperty(canvas, "height"));
            }
            const viewport = autoScaled ? void 0 : prepared.videoViewport;
            if (denseCrop) {
              ctx.drawImage(image, -denseCrop.x, -denseCrop.y);
            } else {
              ctx.drawImage(image, 0, 0, viewport ? viewport.width * pixelRatio : outputWidth, viewport ? viewport.height * pixelRatio : outputHeight);
            }
            if ((chromiumThumb === null || chromiumThumb === void 0 ? void 0 : chromiumThumb.kind) === "default-readback" && !prepared.opaque && !prepared.readFrequently && !options.backgroundColor && !autoScaled && !denseCrop && !viewport && rasterSource === source)
              replaceDefaultScrollbar(ctx, image, chromiumThumb);
            if (useScrollbarReadback && (prepared.opaque || isOpaqueScrollbarRaster(ctx))) {
              const pixels5 = await readScrollbarPixels(image, renderSource, outputWidth, outputHeight, options);
              task.check();
              if (pixels5)
                ctx.putImageData(pixels5, 0, 0);
            }
            if (prepared.pictureLayer && !prepared.opaque && !prepared.readFrequently && rasterSource === source && !useScrollbarReadback && attempt + 1 >= attempts) {
              replaceOpaquePictureLayer(ctx, image, prepared.pictureLayer);
            }
          }
          return {
            canvas,
            requestedWidth: inputWidth,
            requestedHeight: inputHeight
          };
        })();
      }
      return raster;
    };
    const renderRegion = async (serialized, region) => {
      const fullWidth = Math.trunc(canvasWidth * pixelRatio);
      const fullHeight = Math.trunc(canvasHeight * pixelRatio);
      const area = regionPixels(region, width, height, fullWidth, fullHeight);
      if (!options.skipAutoScale && exceedsCanvasDimensions(area.width, area.height))
        throw new RangeError("Canvas region exceeds the canvas dimension limit");
      const bands = solidBands;
      if (!bands && !options.skipAutoScale && exceedsCanvasDimensions(fullWidth, fullHeight))
        throw new RangeError("This region requires a full-size raster beyond the canvas dimension limit");
      const canvas = readDOMMethod(document, "createElement")("canvas");
      writeDOMProperty(canvas, "width", area.width);
      writeDOMProperty(canvas, "height", area.height);
      const style = readDOMProperty(canvas, "style");
      writeDOMProperty(style, "width", `${region.width * canvasWidth / width}px`);
      writeDOMProperty(style, "height", `${region.height * canvasHeight / height}px`);
      if (bands) {
        task.stage("render");
        task.check();
        const context = getContext(canvas);
        const bottom = area.top + area.height;
        let start = 0;
        for (let index = 0; index < bands.length; index += 1) {
          const { end, color } = bands[index];
          if (start >= bottom)
            break;
          if (end > area.top) {
            const top = Math.max(start, area.top);
            context.fillStyle = color;
            context.fillRect(0, top - area.top, area.width, Math.min(end, bottom) - top);
          }
          start = end;
        }
        return canvas;
      }
      const { canvas: full } = await render(serialized);
      task.check();
      if (readDOMProperty(full, "width") !== fullWidth || readDOMProperty(full, "height") !== fullHeight)
        throw new RangeError("The full raster cannot preserve the region pixel scale");
      const pixels5 = getContext(full).getImageData(area.left, area.top, area.width, area.height);
      const regionImageData = new ImageData(new Uint8ClampedArray(pixels5.data), area.width, area.height);
      getContext(canvas).putImageData(regionImageData, 0, 0);
      return canvas;
    };
    return {
      render,
      renderRegion,
      regionRequiresFullRaster,
      dispose() {
        solidBands = void 0;
        videoRaster = void 0;
        firefoxVideoFrame = void 0;
        fractionalFixed = void 0;
        raster = void 0;
      }
    };
  }

  // node_modules/html-to-image/es/jpeg-dpi.js
  var emptyJfifHeader = new Uint8Array([
    255,
    216,
    255,
    224,
    0,
    16,
    74,
    70,
    73,
    70,
    0,
    1,
    2,
    1,
    0,
    0,
    0,
    0,
    0,
    0
  ]);
  async function setJpegDpi(blob, dpi) {
    if ((blob === null || blob === void 0 ? void 0 : blob.type) !== "image/jpeg")
      return blob;
    if (!Number.isInteger(dpi) || dpi < 1 || dpi > 65535)
      throw new RangeError("JPEG DPI must be an integer between 1 and 65535");
    const prefix = new Uint8Array(await blob.slice(0, emptyJfifHeader.length).arrayBuffer());
    const original = new DataView(prefix.buffer);
    if (prefix.length < 2 || original.getUint16(0) !== 65496)
      throw new TypeError("Cannot set DPI on an invalid JPEG");
    const hasJfif = prefix.length === emptyJfifHeader.length && original.getUint16(2) === 65504 && original.getUint16(4) >= 16 && original.getUint16(4) + 4 <= blob.size && original.getUint32(6) === 1246120262 && prefix[10] === 0;
    const header = hasJfif ? prefix : emptyJfifHeader.slice();
    const metadata = new DataView(header.buffer);
    metadata.setUint8(13, 1);
    metadata.setUint16(14, dpi);
    metadata.setUint16(16, dpi);
    const remainder2 = blob.slice(hasJfif ? header.length : 2);
    return new Blob([header, remainder2], { type: blob.type });
  }

  // node_modules/html-to-image/es/capture-output.js
  function createCaptureOutput(snapshot, options, task, release) {
    const { width, height } = snapshot;
    let svg = snapshot.svg;
    const raster = createCaptureRaster(snapshot, options, task);
    let disposed = false;
    const outputRaster = async (encode) => {
      const { canvas, requestedWidth, requestedHeight } = await raster.render(svg);
      task.check();
      const output = await encode(canvas);
      if (output != null && output !== "data:,") {
        task.output({
          kind: "raster",
          width: readDOMProperty(canvas, "width"),
          height: readDOMProperty(canvas, "height"),
          requestedWidth,
          requestedHeight
        });
      }
      return output;
    };
    const capture = {
      width,
      height,
      get diagnostics() {
        return Object.freeze([...task.diagnostics]);
      },
      regionRequiresFullRaster: raster.regionRequiresFullRaster,
      toSvg: () => task.run(async () => {
        task.output({ kind: "svg", width, height });
        return svg;
      }),
      toCanvas: (output) => task.run(async () => {
        if (output != null && typeof output !== "object")
          throw new TypeError("Canvas options must be an object");
        if ((output === null || output === void 0 ? void 0 : output.region) != null && typeof output.region !== "object")
          throw new RangeError("Canvas region must be inside the capture");
        const region = output === null || output === void 0 ? void 0 : output.region;
        if (region) {
          const { x, y, width: width2, height: height2 } = region;
          const input = { x, y, width: width2, height: height2 };
          const canvas = await raster.renderRegion(svg, input);
          task.output({
            kind: "region",
            width: readDOMProperty(canvas, "width"),
            height: readDOMProperty(canvas, "height"),
            region: Object.freeze(input),
            requiresFullRaster: raster.regionRequiresFullRaster
          });
          return canvas;
        }
        return outputRaster((source) => {
          const canvas = readDOMMethod(readDOMProperty(source, "ownerDocument"), "createElement")("canvas");
          writeDOMProperty(canvas, "width", readDOMProperty(source, "width"));
          writeDOMProperty(canvas, "height", readDOMProperty(source, "height"));
          writeDOMProperty(readDOMProperty(canvas, "style"), "cssText", readDOMProperty(readDOMProperty(source, "style"), "cssText"));
          getContext(canvas).drawImage(source, 0, 0);
          return canvas;
        });
      }),
      toPng: () => task.run(() => outputRaster((canvas) => readDOMMethod(canvas, "toDataURL")("image/png"))),
      toJpeg: (encoding = {}) => task.run(() => outputRaster(async (canvas) => {
        var _a, _b, _c;
        const quality = (_b = (_a = encoding.quality) !== null && _a !== void 0 ? _a : options.quality) !== null && _b !== void 0 ? _b : 1;
        const dpi = (_c = encoding.jpegDpi) !== null && _c !== void 0 ? _c : options.jpegDpi;
        if (dpi == null)
          return readDOMMethod(canvas, "toDataURL")("image/jpeg", quality);
        const jpeg = await canvasToBlob(canvas, { type: "image/jpeg", quality });
        const output = await setJpegDpi(jpeg, dpi);
        return output ? blobToDataURL(output) : "data:,";
      })),
      toBlob: (encoding = {}) => task.run(() => outputRaster((canvas) => {
        var _a, _b, _c;
        const result = canvasToBlob(canvas, {
          type: (_a = encoding.type) !== null && _a !== void 0 ? _a : options.type,
          quality: (_b = encoding.quality) !== null && _b !== void 0 ? _b : options.quality
        });
        const dpi = (_c = encoding.jpegDpi) !== null && _c !== void 0 ? _c : options.jpegDpi;
        if (dpi == null)
          return result;
        return result.then((blob) => setJpegDpi(blob, dpi));
      })),
      toImageData: () => task.run(() => outputRaster((canvas) => getContext(canvas).getImageData(0, 0, readDOMProperty(canvas, "width"), readDOMProperty(canvas, "height")))),
      toPixelData: async () => (await capture.toImageData()).data,
      dispose: () => {
        if (disposed)
          return;
        disposed = true;
        svg = null;
        raster.dispose();
        task.dispose();
        release();
      }
    };
    return Object.freeze(capture);
  }

  // node_modules/html-to-image/es/solid-band-region.js
  var html4 = "http://www.w3.org/1999/xhtml";
  var ordinaryStyle = {
    display: "block",
    "writing-mode": "horizontal-tb",
    direction: "ltr",
    float: "none",
    "align-self": "auto",
    "justify-self": "auto",
    "min-width": "0px",
    "min-height": "0px",
    "max-width": "none",
    "max-height": "none",
    "aspect-ratio": "auto",
    visibility: "visible",
    opacity: "1",
    "mix-blend-mode": "normal",
    "content-visibility": "visible",
    content: "normal",
    contain: "none",
    "container-type": "normal",
    "position-anchor": ["auto", "normal"],
    "position-area": "none",
    "position-try-fallbacks": "none",
    "z-index": "auto",
    transform: "none",
    translate: "none",
    rotate: "none",
    scale: "none",
    perspective: "none",
    "offset-path": "none",
    filter: "none",
    "backdrop-filter": "none",
    clip: "auto",
    "clip-path": "none",
    "mask-image": "none",
    "mask-border-source": "none",
    "-webkit-mask-box-image-source": "none",
    "-webkit-box-reflect": "none",
    "background-image": "none",
    "background-clip": "border-box",
    "-webkit-background-clip": "border-box",
    "border-image-source": "none",
    "box-shadow": "none",
    "outline-style": "none",
    "animation-name": "none",
    "border-top-left-radius": "0px",
    "border-top-right-radius": "0px",
    "border-bottom-left-radius": "0px",
    "border-bottom-right-radius": "0px"
  };
  var defaults = Object.entries(ordinaryStyle);
  var unpaintedEdges = ["top", "right", "bottom", "left"].flatMap((side) => [
    `margin-${side}`,
    `padding-${side}`,
    `border-${side}-width`
  ]);
  function plainBox(node) {
    if (elementProperty(node, "namespaceURI") !== html4 || elementProperty(node, "localName") !== "div")
      return;
    const has = readDOMMethod(node, "hasAttribute");
    if (has("hidden") || has("popover"))
      return;
    const value2 = readDOMMethod(elementStyle(node), "getPropertyValue");
    if (value2("display") !== "block" || value2("all") || !["", "none", "auto"].includes(value2("appearance")) || !["", "1", "normal"].includes(value2("zoom")) || defaults.some(([name, initial5]) => {
      const text = value2(name);
      return !!text && ![initial5].flat().includes(text);
    }) || unpaintedEdges.some((name) => !["", "0px"].includes(value2(name))))
      return;
    return value2;
  }
  function solidBandRegions(root, width, height, outputHeight) {
    if (![width, height, outputHeight].every(Number.isSafeInteger) || outputHeight <= 0)
      return;
    const children = readDOMProperty(root, "children");
    const count = readDOMProperty(children, "length");
    if (!count)
      return;
    const value2 = plainBox(root);
    if (!value2 || value2("width") !== `${width}px` || value2("height") !== `${height}px` || ["top", "right", "bottom", "left"].some((name) => !["", "auto", "0px"].includes(value2(name))) || ["overflow-x", "overflow-y"].some((name) => value2(name) !== "hidden"))
      return;
    const first = plainBox(readDOMProperty(children, 0));
    if (!first)
      return;
    const position = first("position");
    const absolute = position === "absolute";
    if (!absolute && position !== "static")
      return;
    const rootPosition = value2("position");
    if (rootPosition !== "relative" && (absolute || rootPosition !== "static"))
      return;
    if (!absolute && ["column-count", "column-width"].some((name) => !["", "auto"].includes(value2(name))))
      return;
    const nodes = readDOMProperty(root, "childNodes");
    if (count !== readDOMProperty(nodes, "length") && (absolute || !["", "normal", "nowrap"].includes(value2("white-space")) || !["", "collapse"].includes(value2("white-space-collapse")) || Array.from(nodes).some((node) => {
      const type = readDOMProperty(node, "nodeType");
      return type !== Node.ELEMENT_NODE && type !== Node.COMMENT_NODE && (type !== Node.TEXT_NODE || !/^[\t\n\f\r ]*$/.test(readDOMProperty(node, "textContent") || ""));
    })))
      return;
    const bands = [];
    let top = 0;
    for (let index = 0; index < count; index += 1) {
      const child = readDOMProperty(children, index);
      if (readDOMProperty(child, "firstChild"))
        return;
      const row = index === 0 ? first : plainBox(child);
      if (!row || row("position") !== position || row("width") !== `${width}px` || absolute && (row("left") !== "0px" || row("top") !== `${top}px`) || ["overflow-x", "overflow-y"].some((name) => !["", "visible"].includes(row(name))))
        return;
      const size = row("height");
      const color = row("background-color");
      if (!/^[1-9]\d*px$/.test(size) || !/^rgb\(\d+, \d+, \d+\)$/.test(color))
        return;
      top += parseInt(size, 10);
      const end = top * outputHeight / height;
      if (top > height || !Number.isInteger(end))
        return;
      bands.push({ end, color });
    }
    return top === height ? bands : void 0;
  }

  // node_modules/html-to-image/es/capture.js
  async function waitForFontLayout(ready, signal) {
    if (signal.aborted)
      throw signal.reason;
    let abort;
    const aborted = new Promise((_resolve, reject2) => {
      abort = () => reject2(signal.reason);
      signal.addEventListener("abort", abort, { once: true });
    });
    try {
      await Promise.race([ready, aborted]);
    } finally {
      signal.removeEventListener("abort", abort);
    }
  }
  async function createCapture(node, options, task, release = () => {
  }) {
    let rootLayout;
    let firefoxVideo;
    try {
      return await task.run(async () => {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        const source = node;
        if (options.waitForFonts) {
          const owner = readDOMProperty(source, "ownerDocument");
          const fonts = readDOMProperty(owner, "fonts");
          if (fonts) {
            readDOMMethod(source, "getBoundingClientRect")();
            await waitForFontLayout(readDOMProperty(fonts, "ready"), task.context.signal);
            task.check();
          }
        }
        const html5 = elementProperty(source, "namespaceURI") === "http://www.w3.org/1999/xhtml";
        const viewport = html5 ? prepareDocumentViewport(source, options) : void 0;
        const dimensions = viewport ? {
          width: viewport.width,
          height: viewport.height,
          legacyVideoViewport: void 0
        } : getImageSize(source, options);
        const { width, height } = dimensions;
        const pixelRatio = (_a = options.pixelRatio) !== null && _a !== void 0 ? _a : getPixelRatio();
        const nativeRatio = sourceWebKitRatio(node);
        const allowFractionalFixed = supportedSafari272() && !navigator.platform.startsWith("Mac") && nativeRatio === 3 && pixelRatio === 3 && ((_b = options.canvasWidth) !== null && _b !== void 0 ? _b : width) === width && ((_c = options.canvasHeight) !== null && _c !== void 0 ? _c : height) === height && (options.onClone != null || options.onCloneNode != null);
        const canvasWidth = (_d = options.canvasWidth) !== null && _d !== void 0 ? _d : width;
        const canvasHeight = (_e = options.canvasHeight) !== null && _e !== void 0 ? _e : height;
        if ([width, height, canvasWidth, canvasHeight].some((value2) => !Number.isFinite(value2) || value2 < 0) || !Number.isFinite(pixelRatio) || pixelRatio <= 0) {
          throw new Error("Capture dimensions must be finite and non-negative; pixelRatio must be positive");
        }
        task.stage("clone");
        const plugins = options.plugins || [];
        const hasCloneCallbacks = options.onClone || options.onCloneNode || plugins.some(({ transformClone }) => transformClone);
        const bodyBackground = html5 && !hasCloneCallbacks ? prepareBodyCanvasBackground(source, options, width, height) : void 0;
        const chromiumThumb = html5 && !viewport && pixelRatio === 1 && canvasWidth === width && canvasHeight === height && width <= 2048 && height <= 2048 && options.width == null && options.height == null && !hasCloneCallbacks && !options.filter && !options.includeStyleProperties && !options.stylePropertiesForNode && !Object.keys(options.style || {}).length ? readChromiumThumb(source, width, height) : void 0;
        const svgShapeGrid = canvasWidth === width && canvasHeight === height && pixelRatio === nativeRatio && !options.onClone && !options.onCloneNode && !((_f = options.plugins) === null || _f === void 0 ? void 0 : _f.length) && !options.includeStyleProperties && !Object.keys(options.style || {}).length ? sourceWebKitSVGShapeGrid(source, width, height, nativeRatio) : void 0;
        task.svgShapeGrid = (svgShapeGrid === null || svgShapeGrid === void 0 ? void 0 : svgShapeGrid.svgShapeTransform) && (options.filter || options.stylePropertiesForNode) ? void 0 : svgShapeGrid;
        const embeddedImagePhase = pixelRatio === nativeRatio && canvasWidth === width && canvasHeight === height && !hasCloneCallbacks && !Object.keys(options.style || {}).length ? sourceWebKitImagePhase(source, width, height, nativeRatio, !options.includeStyleProperties && !options.stylePropertiesForNode) : void 0;
        selectVideoRaster(source, options, width, height, nativeRatio, pixelRatio);
        if (html5 && !viewport && canvasWidth === width && canvasHeight === height)
          firefoxVideo = observeFirefoxVideo(source, task, width, height, pixelRatio);
        rootLayout = html5 ? prepareRootLayout(source, options, viewport, allowFractionalFixed) : void 0;
        if (nativeRatio === 2 && pixelRatio === 1 && options.stabilizationAttempts == null && !hasCloneCallbacks && !options.includeStyleProperties && !options.stylePropertiesForNode && !options.backgroundColor && width === canvasWidth && height === canvasHeight)
          task.naturalSecondLayers = /* @__PURE__ */ new WeakSet();
        const root = await cloneNode(source, options, true, false, void 0, rootLayout);
        firefoxVideo === null || firefoxVideo === void 0 ? void 0 : firefoxVideo.rememberClone(root);
        const cloneDocument = readDOMProperty(root, "ownerDocument");
        applyStyle(root, options);
        task.stage("transform");
        const context = Object.freeze({ root, signal: task.context.signal });
        if (options.onClone)
          await options.onClone(context);
        for (let i = 0; i < plugins.length; i += 1) {
          task.check();
          await ((_h = (_g = plugins[i]).transformClone) === null || _h === void 0 ? void 0 : _h.call(_g, context));
        }
        const fixedHooks = rootLayout === null || rootLayout === void 0 ? void 0 : rootLayout.fixedHooks;
        if (fixedHooks) {
          finishFixedHookInsets(fixedHooks, source, root, options);
          task.recordFractionalFixed(fixedHooks.fractional);
        }
        task.stage("resources");
        await ensureSVGSymbols(node, root, options);
        task.clearInheritedStyles();
        const bodyHasStylesheet = bodyBackground && readDOMMethod(root, "querySelector")("style, link[rel~=stylesheet]");
        await embedWebFonts(root, options, node);
        task.cssAnimations.prepareSources(root, (copy) => task.getCloneSource(copy));
        task.clearCloneSources();
        const canYieldResources = !firefoxVideo && !chromiumThumb;
        const yieldBeforeImages = canYieldResources && task.maybeYieldClone();
        if (yieldBeforeImages)
          await yieldBeforeImages;
        task.check();
        await embedImages(root, options);
        const styles = task.getClonedStyles(root);
        const clonedStyles = await embedClonedStyles(styles.text, cloneDocument, options);
        const yieldBeforeSerialize = canYieldResources && task.maybeYieldClone();
        if (yieldBeforeSerialize)
          await yieldBeforeSerialize;
        task.stage("serialize");
        finishMarginCascade(rootLayout === null || rootLayout === void 0 ? void 0 : rootLayout.cascade, root);
        finishContentVisibility(rootLayout === null || rootLayout === void 0 ? void 0 : rootLayout.visibility, root);
        finishRetainedInsets(rootLayout === null || rootLayout === void 0 ? void 0 : rootLayout.retainedInsets, root);
        const preserveInsetOrder = Boolean(hasCloneCallbacks || Object.keys(options.style || {}).length);
        const firefoxVideoFrame = firefoxVideo === null || firefoxVideo === void 0 ? void 0 : firefoxVideo.finish(root);
        firefoxVideo = void 0;
        const videoRaster = takeVideoRaster(options);
        const rasterRoot = wrapDocumentViewport(root, viewport);
        const taskSVGTransform = task.getSVGTransform();
        const svgShapeReadback = task.svgShapePaint ? task.svgShapeGrid : void 0;
        const canRearrangeSnapshot = !hasCloneCallbacks && !taskSVGTransform && !svgShapeReadback && !embeddedImagePhase && !videoRaster && !firefoxVideoFrame && !chromiumThumb && !styles.insetScrollbarShadow && !task.fractionalFixed.size;
        const svgTransform = canRearrangeSnapshot && bodyBackground && !bodyHasStylesheet && !clonedStyles ? (svg2) => {
          paintBodyCanvasBackground(svg2, root, bodyBackground);
          return svg2;
        } : taskSVGTransform;
        const solidBands = rasterRoot === root && !clonedStyles && !svgTransform && !preserveInsetOrder && !options.includeStyleProperties && !options.stylePropertiesForNode && !chromiumThumb && !styles.insetScrollbarShadow && !firefoxVideoFrame ? solidBandRegions(root, width, height, Math.trunc(canvasHeight * pixelRatio)) : void 0;
        const stabilizationAttempts = getStabilizationAttempts(rasterRoot, options.stabilizationAttempts);
        const completeStyles = canRearrangeSnapshot && !clonedStyles && !options.includeStyleProperties && !options.stylePropertiesForNode;
        if (completeStyles)
          sharePseudoStyles(rasterRoot);
        const svg = await nodeToDataURL(rasterRoot, width, height, cloneDocument, clonedStyles, svgTransform, preserveInsetOrder, canRearrangeSnapshot);
        task.check();
        const bitmapChild = task.naturalSecondLayers ? readDOMProperty(rasterRoot, "firstElementChild") : null;
        const snapshot = {
          svg,
          solidBands,
          opaqueBackgroundPossible: !!svgTransform || mayHaveOpaqueBackground(rasterRoot),
          width,
          height,
          canvasWidth,
          canvasHeight,
          pixelRatio,
          nativeRatio,
          stabilizationAttempts,
          fixedBitmapWidth: stabilizationAttempts === 2 && !!task.naturalSecondLayers && mayHaveDownscaledBackground(bitmapChild !== null && bitmapChild !== void 0 ? bitmapChild : rasterRoot),
          naturalSecondLayer: !!bitmapChild && ((_j = task.naturalSecondLayers) === null || _j === void 0 ? void 0 : _j.has(bitmapChild)),
          // Only the desktop Safari bitmap policy can select multiple default
          // draws with a known WebKit device ratio. Explicit attempts always win.
          isolatedBitmapCandidate: stabilizationAttempts > 1 && options.stabilizationAttempts == null && (nativeRatio === 1 || nativeRatio === 2) && pixelRatio === 1 && width === canvasWidth && height === canvasHeight && rasterRoot === root && completeStyles && !svgTransform && !preserveInsetOrder && !options.backgroundColor,
          embeddedImagePhase,
          svgShapeReadback,
          fractionalFixed: task.fractionalFixed.size ? new Map(task.fractionalFixed) : void 0,
          legacyVideoViewport: preserveInsetOrder ? void 0 : dimensions.legacyVideoViewport,
          insetScrollbarShadow: styles.insetScrollbarShadow,
          videoRaster,
          firefoxVideoFrame,
          chromiumThumb: chromiumThumb && JSON.stringify(chromiumThumb) === JSON.stringify(readChromiumThumb(source, width, height)) ? chromiumThumb : void 0
        };
        task.clearSnapshotResources();
        return createCaptureOutput(snapshot, options, task, release);
      });
    } catch (error) {
      task.dispose();
      release();
      throw error;
    } finally {
      firefoxVideo === null || firefoxVideo === void 0 ? void 0 : firefoxVideo.stop();
      takeVideoRaster(options);
      disposeMarginCascade(rootLayout === null || rootLayout === void 0 ? void 0 : rootLayout.cascade);
      disposeContentVisibility(rootLayout === null || rootLayout === void 0 ? void 0 : rootLayout.visibility);
    }
  }

  // node_modules/html-to-image/es/renderer.js
  function createRenderer(defaults2 = {}) {
    const configuration = copyOptions(defaults2);
    const tasks2 = /* @__PURE__ */ new Set();
    const captures = /* @__PURE__ */ new Map();
    let disposed = false;
    const start = (options) => {
      if (disposed)
        throw new Error("Renderer has been disposed");
      const task = new CaptureTask(copyOptions(configuration, options));
      tasks2.add(task);
      return task;
    };
    const releaseTask = (task) => {
      tasks2.delete(task);
      captures.delete(task);
    };
    const capture = async (node, options = {}) => {
      const task = start(options);
      const result = await createCapture(node, task.options, task, releaseTask.bind(void 0, task));
      if (disposed || task.context.signal.aborted) {
        result.dispose();
        throw task.context.signal.aborted ? task.context.signal.reason : new Error("Renderer has been disposed");
      }
      captures.set(task, result);
      return result;
    };
    const output = async (node, options, encode) => {
      const snapshot = await capture(node, options);
      try {
        return await encode(snapshot);
      } finally {
        snapshot.dispose();
      }
    };
    return Object.freeze({
      capture,
      toSvg: (node, options = {}) => output(node, options, (snapshot) => snapshot.toSvg()),
      toCanvas: (node, options = {}) => output(node, options, (snapshot) => snapshot.toCanvas()),
      toPng: (node, options = {}) => output(node, options, (snapshot) => snapshot.toPng()),
      toJpeg: (node, options = {}) => output(node, options, (snapshot) => snapshot.toJpeg()),
      toBlob: (node, options = {}) => output(node, options, (snapshot) => snapshot.toBlob()),
      toPixelData: (node, options = {}) => output(node, options, (snapshot) => snapshot.toPixelData()),
      toImageData: (node, options = {}) => output(node, options, (snapshot) => snapshot.toImageData()),
      getFontEmbedCSS: async (node, options = {}) => {
        const task = start(options);
        try {
          return await task.run(() => getWebFontCSS(node, task.options));
        } finally {
          task.dispose();
          tasks2.delete(task);
        }
      },
      dispose: () => {
        if (disposed)
          return;
        disposed = true;
        captures.forEach((snapshot) => snapshot.dispose());
        tasks2.forEach((task) => task.dispose());
        captures.clear();
        tasks2.clear();
      }
    });
  }

  // node_modules/html-to-image/es/index.js
  var renderer = createRenderer();
  function toPng(node, options = {}) {
    return renderer.toPng(node, options);
  }

  // src/share-card.js
  var CARD_SIZE = { width: 1080, height: 1920 };
  var COMPATIBILITY_CARD_SIZE = { width: 1080, height: 1440 };
  var FONT_SANS = '"NotoSansKRLocal", "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
  var FONT_STACK = FONT_SANS;
  var ELEMENT_COLORS = { \uBAA9: "#4f8b66", \uD654: "#d66b55", \uD1A0: "#bd9851", \uAE08: "#8c9ba6", \uC218: "#577da2" };
  var zodiacFontsPromise;
  var LOCAL_FONT_FACES = [
    { family: "Do Hyeon", url: "/fonts/DoHyeon-Regular.ttf", weight: "400" },
    { family: "JuaLocal", url: "/fonts/Jua-Regular.ttf", weight: "400" },
    { family: "NotoSerifKRLocal", url: "/fonts/NotoSerifKR-Korean-Variable.woff2", weight: "700 900", unicodeRange: "U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7A3, U+D7B0-D7FF" },
    { family: "NotoSerifKRLocal", url: "/fonts/NotoSerifKR-Latin-Variable.woff2", weight: "700 900", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" },
    { family: "NotoSansKRLocal", url: "/fonts/NotoSansKR-Korean-Variable.woff2", weight: "500 700", unicodeRange: "U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7A3, U+D7B0-D7FF" },
    { family: "NotoSansKRLocal", url: "/fonts/NotoSansKR-Latin-Variable.woff2", weight: "500 700", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }
  ];
  function ensureZodiacFonts() {
    if (!document.fonts || typeof FontFace === "undefined") return Promise.resolve();
    if (!zodiacFontsPromise) zodiacFontsPromise = (async () => {
      await Promise.all(LOCAL_FONT_FACES.map(async ({ family: family2, url, weight, unicodeRange }) => {
        const face = new FontFace(family2, `url("${url}")`, { weight, ...unicodeRange ? { unicodeRange } : {} });
        document.fonts.add(await face.load());
      }));
      await Promise.all([
        document.fonts.load('400 40px "Do Hyeon"'),
        document.fonts.load('400 56px "JuaLocal"'),
        document.fonts.load('900 128px "NotoSerifKRLocal"'),
        document.fonts.load('500 38px "NotoSansKRLocal"'),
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
      const loaded = new Promise((resolve, reject2) => {
        image.onload = resolve;
        image.onerror = reject2;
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
  var ZODIAC_CARD_LAYOUT = Object.freeze({
    badge: { x: 250, y: 127, width: 580, height: 100 },
    date: { x: 80, y: 278, width: 920, height: 150 },
    sign: { x: 350, y: 449, width: 380, height: 115 },
    score: { x: 82, y: 770, width: 330, height: 130 },
    summary: { x: 475, y: 645, width: 500, height: 185 },
    detail: { x: 475, y: 845, width: 500, height: 150 },
    keywords: [
      { x: 100, y: 1072, width: 300, height: 88 },
      { x: 390, y: 1072, width: 300, height: 88 },
      { x: 680, y: 1072, width: 300, height: 88 }
    ],
    portrait: { x: 282, y: 1218, width: 516, height: 516 },
    watermark: { x: 0, y: 1800, width: 1080, height: 60 }
  });
  function zodiacPosition({ x, y, width, height }) {
    return `--x:${x}px;--y:${y}px;--w:${width}px;--h:${height}px`;
  }
  var ZODIAC_CARD_CSS = `
@font-face{font-family:"Do Hyeon";src:url("/fonts/DoHyeon-Regular.ttf") format("truetype");font-weight:400;font-style:normal}
@font-face{font-family:JuaLocal;src:url("/fonts/Jua-Regular.ttf") format("truetype");font-weight:400;font-style:normal}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Korean-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Latin-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Korean-Variable.woff2") format("woff2-variations");font-weight:500 700;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Latin-Variable.woff2") format("woff2-variations");font-weight:500 700;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
.unse-zodiac-card,.unse-zodiac-card *{box-sizing:border-box}
.unse-zodiac-card{position:relative;width:1080px;height:1920px;overflow:hidden;background:#FBF7EF url("/images/zodiac-today-bg.png") center/100% 100% no-repeat;color:#1E140E;font-family:NotoSansKRLocal,"Noto Sans KR",sans-serif}
.unse-zodiac-card .z-overlay{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);display:flex;align-items:center;justify-content:center;text-align:center}
.unse-zodiac-card .z-badge,.unse-zodiac-card .z-date,.unse-zodiac-card .z-sign,.unse-zodiac-card .z-score,.unse-zodiac-card .z-summary{text-shadow:none;-webkit-font-smoothing:auto}
.unse-zodiac-card .z-badge{color:#fff;font:400 52px/1 JuaLocal,"Noto Sans KR",sans-serif;letter-spacing:1px;white-space:nowrap}
.unse-zodiac-card .z-date{color:#1E140E;font:400 132px/1 JuaLocal,"Noto Sans KR",sans-serif;letter-spacing:normal;white-space:nowrap}
.unse-zodiac-card .z-sign{color:#0F4C3A;font:400 96px/1 JuaLocal,"Noto Sans KR",sans-serif;letter-spacing:normal;white-space:nowrap}
.unse-zodiac-card .z-score{color:#4A230D;font:900 128px/1 NotoSerifKRLocal,"Noto Serif KR",serif;letter-spacing:normal}
.unse-zodiac-card .z-summary,.unse-zodiac-card .z-detail{word-break:keep-all;overflow-wrap:normal;white-space:normal;text-align:left;align-items:center;justify-content:flex-start}
.unse-zodiac-card .z-summary{color:#1A120E;font:700 50px/1.34 NotoSansKRLocal,"Noto Sans KR",sans-serif;letter-spacing:normal}
.unse-zodiac-card .z-detail{color:#2B2118;font:500 38px/1.2 NotoSansKRLocal,"Noto Sans KR",sans-serif}
.unse-zodiac-card .z-pill{color:#1E140E;font:700 36px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
.unse-zodiac-card .z-portrait{overflow:hidden;border-radius:50%;z-index:1}
.unse-zodiac-card .z-portrait img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:center}
.unse-zodiac-card .z-portrait-fallback{width:100%;height:100%;display:grid;place-items:center;color:#332e28;font:300px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif}
.unse-zodiac-card .z-watermark{color:#1E140E;font:700 30px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
`;
  async function createZodiacHtmlCard(data, labels) {
    await ensureZodiacFonts();
    const sourceImage = await loadZodiacImage(data);
    const score = Math.max(0, Math.min(100, Number(data.score) || 0));
    const root = document.createElement("div");
    root.className = "unse-zodiac-capture";
    root.style.cssText = "position:fixed;left:-99999px;top:0;width:1080px;height:1920px;z-index:-1;pointer-events:none";
    root.innerHTML = `<style>${ZODIAC_CARD_CSS}</style>
    <article class="unse-zodiac-card">
      <div class="z-overlay z-badge" data-card-badge></div>
      <div class="z-overlay z-date" data-card-date></div>
      <div class="z-overlay z-sign" data-card-sign></div>
      <div class="z-overlay z-score" data-card-score-area><span data-card-score></span></div>
      <div class="z-overlay z-summary" data-card-summary></div>
      <div class="z-overlay z-detail" data-card-detail></div>
      <div class="z-overlay z-pill" data-card-keyword="0"></div><div class="z-overlay z-pill" data-card-keyword="1"></div><div class="z-overlay z-pill" data-card-keyword="2"></div>
      <div class="z-overlay z-portrait" data-card-portrait></div>
      <div class="z-overlay z-watermark" data-card-watermark></div>
    </article>`;
    const card = root.querySelector(".unse-zodiac-card");
    const position = (selector3, layout) => {
      card.querySelector(selector3).style.cssText = zodiacPosition(layout);
    };
    position("[data-card-badge]", ZODIAC_CARD_LAYOUT.badge);
    position("[data-card-date]", ZODIAC_CARD_LAYOUT.date);
    position("[data-card-sign]", ZODIAC_CARD_LAYOUT.sign);
    position("[data-card-score-area]", ZODIAC_CARD_LAYOUT.score);
    position("[data-card-summary]", ZODIAC_CARD_LAYOUT.summary);
    position("[data-card-detail]", ZODIAC_CARD_LAYOUT.detail);
    position("[data-card-watermark]", ZODIAC_CARD_LAYOUT.watermark);
    ZODIAC_CARD_LAYOUT.keywords.forEach((layout, index) => position(`[data-card-keyword="${index}"]`, layout));
    position("[data-card-portrait]", ZODIAC_CARD_LAYOUT.portrait);
    const setText = (selector3, value2) => {
      card.querySelector(selector3).textContent = String(value2 ?? "");
    };
    setText("[data-card-badge]", labels.badge);
    setText("[data-card-date]", data.title);
    setText("[data-card-sign]", data.subtitle || "");
    setText("[data-card-score]", score);
    setText("[data-card-summary]", data.summary || "");
    setText("[data-card-detail]", data.detail || "");
    setText("[data-card-watermark]", labels.watermark);
    (data.keywords || []).slice(0, 3).forEach((keyword, index) => {
      const text = String(keyword).trim();
      setText(`[data-card-keyword="${index}"]`, text.startsWith("#") ? text : `#${text}`);
    });
    const portrait = card.querySelector("[data-card-portrait]");
    if (sourceImage) {
      const image = document.createElement("img");
      image.alt = "";
      image.src = sourceImage.src;
      portrait.append(image);
    } else {
      const fallback = document.createElement("div");
      fallback.className = "z-portrait-fallback";
      fallback.textContent = data.emoji || "\u262F";
      portrait.append(fallback);
    }
    document.body.append(root);
    try {
      await document.fonts.ready;
      await Promise.all([...card.querySelectorAll("img")].map((image) => image.decode ? image.decode() : new Promise((resolve, reject2) => {
        image.onload = resolve;
        image.onerror = reject2;
      })));
      await document.fonts.load('400 40px "Do Hyeon"');
      await document.fonts.load('400 56px "JuaLocal"');
      await document.fonts.load('900 128px "NotoSerifKRLocal"');
      await document.fonts.load('700 50px "NotoSansKRLocal"');
      await document.fonts.ready;
      const dataUrl = await toPng(card, { width: CARD_SIZE.width, height: CARD_SIZE.height, pixelRatio: 1, cacheBust: false });
      return await (await fetch(dataUrl)).blob();
    } finally {
      root.remove();
    }
  }
  var COMPATIBILITY_CARD_LAYOUT = Object.freeze({
    background: { x: 0, y: 0, width: 1080, height: 1440 },
    badge: { x: 330, y: 111, width: 420, height: 98 },
    names: { x: 145, y: 265, width: 790, height: 110 },
    score: { x: 300, y: 414, width: 480, height: 106 },
    summary: { x: 158, y: 546, width: 764, height: 140 },
    elements: {
      first: {
        \uBAA9: { x: 214, y: 734, width: 120, height: 120 },
        \uC218: { x: 72, y: 824, width: 120, height: 120 },
        \uD654: { x: 357, y: 824, width: 120, height: 120 },
        \uAE08: { x: 120, y: 971, width: 120, height: 120 },
        \uD1A0: { x: 303, y: 971, width: 120, height: 120 }
      },
      second: {
        \uBAA9: { x: 748, y: 734, width: 120, height: 120 },
        \uC218: { x: 604, y: 824, width: 120, height: 120 },
        \uD654: { x: 889, y: 824, width: 120, height: 120 },
        \uAE08: { x: 662, y: 971, width: 120, height: 120 },
        \uD1A0: { x: 845, y: 971, width: 120, height: 120 }
      }
    },
    watermark: { x: 0, y: 1340, width: 1080, height: 52 }
  });
  var COMPATIBILITY_ELEMENT_ORDER = ["\uBAA9", "\uC218", "\uD654", "\uAE08", "\uD1A0"];
  var COMPATIBILITY_ELEMENT_LABELS_EN = Object.freeze({ \uBAA9: "Wood", \uC218: "Water", \uD654: "Fire", \uAE08: "Metal", \uD1A0: "Earth" });
  var compatibilityFontEmbedCssPromise;
  var COMPATIBILITY_CARD_CSS = `
@font-face{font-family:JuaLocal;src:url("/fonts/Jua-Regular.ttf") format("truetype");font-weight:400;font-style:normal}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Korean-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Latin-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Korean-Variable.woff2") format("woff2-variations");font-weight:500 700;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Latin-Variable.woff2") format("woff2-variations");font-weight:500 700;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
.compatibility-capture,.compatibility-capture *{box-sizing:border-box}
.compatibility-capture .compatibility-card{position:relative;width:1080px;height:1440px;overflow:hidden;background:#FFF8F3;color:#35191E;font-family:NotoSansKRLocal,"Noto Sans KR",sans-serif}
.compatibility-capture .compatibility-card .c-bg{position:absolute;object-fit:cover;object-position:center center;transform:scale(1.14,1.02);transform-origin:center center}
.compatibility-capture .compatibility-card .c-text{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center}
.compatibility-capture .compatibility-card .c-badge{display:flex;align-items:center;justify-content:center;padding:0;color:#FFF9F3;font:400 56px/1 JuaLocal,"Noto Sans KR",sans-serif;letter-spacing:1px;text-align:center;white-space:nowrap}
.compatibility-capture .compatibility-card .c-names{justify-content:space-between;color:#35191E;font:400 76px/1 JuaLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
.compatibility-capture .compatibility-card .c-name{display:block;width:340px;overflow:hidden;text-overflow:clip}
.compatibility-capture .compatibility-card .c-name:first-child{transform:translateX(30px)}
.compatibility-capture .compatibility-card .c-name:last-child{transform:translateX(-30px)}
.compatibility-capture .compatibility-card .c-heart{flex:0 0 70px;color:#E53935;font:700 76px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif}
.compatibility-capture .compatibility-card .c-score{gap:16px;color:#FFF9F3;font:400 64px/1 JuaLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
.compatibility-capture .compatibility-card .c-score-number{margin:0 4px;color:#F5D033;font:900 84px/1 NotoSerifKRLocal,"Noto Serif KR",serif}
.compatibility-capture .compatibility-card .c-summary{left:50%;display:flex;align-items:center;justify-content:center;padding:0 22px;color:#251713;font:700 40px/1.34 NotoSansKRLocal,"Noto Sans KR",sans-serif;text-align:center;word-break:keep-all;overflow-wrap:normal;transform:translateX(-50%)}
.compatibility-capture .compatibility-card .c-element{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;text-align:center;color:#261B14;font:700 36px/1.08 NotoSansKRLocal,"Noto Sans KR",sans-serif;text-shadow:0 1px 1px rgba(255,255,255,.85);transform:translateY(6px)}
.compatibility-capture .compatibility-card .c-element-count{font:700 40px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif}
.compatibility-capture .compatibility-card .c-watermark{color:#0F4C3A;font:700 30px/1 NotoSansKRLocal,"Noto Sans KR",sans-serif;white-space:nowrap}
.compatibility-capture--en .compatibility-card .c-badge{font-size:38px;letter-spacing:0}
.compatibility-capture--en .compatibility-card .c-score{gap:10px;font-size:36px}
.compatibility-capture--en .compatibility-card .c-score-number{margin:0 2px;font-size:60px}
.compatibility-capture--en .compatibility-card .c-summary{padding:0 30px;font-size:27px;line-height:1.2;word-break:normal;overflow-wrap:normal}
.compatibility-capture--en .compatibility-card .c-element-label{font-size:19px;line-height:1.05;white-space:nowrap}
.compatibility-capture--en .compatibility-card .c-element-count{font-size:32px}
`;
  function layoutStyle(layout) {
    return `left:${layout.x}px;top:${layout.y}px;width:${layout.width}px;height:${layout.height}px`;
  }
  function compatibilityElementCount(elements2, key) {
    const aliases2 = { \uBAA9: "wood", \uD654: "fire", \uD1A0: "earth", \uAE08: "metal", \uC218: "water" };
    return Number(elements2?.[key] ?? elements2?.[aliases2[key]] ?? 0);
  }
  async function fontDataUrl(path3) {
    const response = await fetch(path3);
    if (!response.ok) throw new Error(`Could not load share-card font: ${path3}`);
    const blob = await response.blob();
    return new Promise((resolve, reject2) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject2(reader.error || new Error(`Could not embed share-card font: ${path3}`));
      reader.readAsDataURL(blob);
    });
  }
  function getCompatibilityFontEmbedCSS() {
    if (!compatibilityFontEmbedCssPromise) compatibilityFontEmbedCssPromise = (async () => {
      const [jua, sansKorean, sansLatin, serifKorean, serifLatin] = await Promise.all([
        fontDataUrl("/fonts/Jua-Regular.ttf"),
        fontDataUrl("/fonts/NotoSansKR-Korean-Variable.woff2"),
        fontDataUrl("/fonts/NotoSansKR-Latin-Variable.woff2"),
        fontDataUrl("/fonts/NotoSerifKR-Korean-Variable.woff2"),
        fontDataUrl("/fonts/NotoSerifKR-Latin-Variable.woff2")
      ]);
      return `
@font-face{font-family:JuaLocal;src:url("${jua}") format("truetype");font-weight:400;font-style:normal}
@font-face{font-family:NotoSansKRLocal;src:url("${sansKorean}") format("woff2");font-weight:500 700;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSansKRLocal;src:url("${sansLatin}") format("woff2");font-weight:500 700;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:NotoSerifKRLocal;src:url("${serifKorean}") format("woff2");font-weight:700 900;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSerifKRLocal;src:url("${serifLatin}") format("woff2");font-weight:700 900;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
`;
    })();
    return compatibilityFontEmbedCssPromise;
  }
  function formatCompatibilityName(name) {
    const value2 = String(name ?? "");
    return /^[가-힣]{3}$/.test(value2) ? `${value2[0]} ${value2.slice(1)}` : value2;
  }
  async function createCompatibilityHtmlCard(data, labels) {
    await ensureZodiacFonts();
    const isEnglish = labels.points === "pts";
    const root = document.createElement("div");
    root.className = isEnglish ? "compatibility-capture compatibility-capture--en" : "compatibility-capture";
    root.style.cssText = `position:fixed;left:-99999px;top:0;width:${COMPATIBILITY_CARD_SIZE.width}px;height:${COMPATIBILITY_CARD_SIZE.height}px;z-index:-1;pointer-events:none`;
    root.innerHTML = `<style>${COMPATIBILITY_CARD_CSS}</style><article class="compatibility-card">
    <img class="c-bg" alt="" src="/images/compatibility-card-bg.png">
    <div class="c-text c-badge" data-compat-badge></div>
    <div class="c-text c-names"><span class="c-name" data-compat-first></span><span class="c-heart" aria-hidden="true">\u2665</span><span class="c-name" data-compat-second></span></div>
    <div class="c-text c-score"><span data-compat-score-label></span><span class="c-score-number" data-compat-score></span><span data-compat-points></span></div>
    <div class="c-text c-summary" data-compat-summary></div>
    <div class="c-elements"></div>
    <div class="c-text c-watermark" data-compat-watermark></div>
  </article>`;
    const card = root.querySelector(".compatibility-card");
    const layout = COMPATIBILITY_CARD_LAYOUT;
    const place = (selector3, box) => {
      card.querySelector(selector3).style.cssText = layoutStyle(box);
    };
    place(".c-bg", layout.background);
    place(".c-badge", layout.badge);
    place(".c-names", layout.names);
    place(".c-score", layout.score);
    place(".c-summary", layout.summary);
    card.querySelector(".c-summary").style.left = "50%";
    place(".c-watermark", layout.watermark);
    const setText = (selector3, value2) => {
      card.querySelector(selector3).textContent = String(value2 ?? "");
    };
    setText("[data-compat-badge]", labels.badge || labels.compatibility);
    setText("[data-compat-first]", formatCompatibilityName(data.firstName));
    setText("[data-compat-second]", formatCompatibilityName(data.secondName));
    setText("[data-compat-score-label]", labels.score || "\uAD81\uD569");
    setText("[data-compat-score]", Math.max(0, Math.min(100, Number(data.score) || 0)));
    setText("[data-compat-points]", labels.points || "\uC810");
    setText("[data-compat-summary]", data.summary || "");
    setText("[data-compat-watermark]", labels.watermark || "\uBD84\uCD08\uC0AC\uC8FC | ifortuneguide.com");
    const elements2 = card.querySelector(".c-elements");
    for (const side of ["first", "second"]) {
      for (const key of COMPATIBILITY_ELEMENT_ORDER) {
        const position = layout.elements[side][key];
        const item = document.createElement("div");
        item.className = "c-element";
        item.style.cssText = layoutStyle(position);
        item.innerHTML = `<span class="c-element-label"></span><span class="c-element-count"></span>`;
        item.children[0].textContent = isEnglish ? COMPATIBILITY_ELEMENT_LABELS_EN[key] : key;
        item.children[1].textContent = String(compatibilityElementCount(data[`${side}Elements`], key));
        elements2.append(item);
      }
    }
    const firstName = card.querySelector("[data-compat-first]");
    const secondName = card.querySelector("[data-compat-second]");
    document.body.append(root);
    try {
      await Promise.all([
        document.fonts.load('400 76px "JuaLocal"'),
        document.fonts.load('900 84px "NotoSerifKRLocal"'),
        document.fonts.load('700 40px "NotoSansKRLocal"')
      ]);
      await document.fonts.ready;
      for (const name of [firstName, secondName]) {
        let fontSize = 76;
        name.style.fontSize = `${fontSize}px`;
        while (name.scrollWidth > name.clientWidth && fontSize > 36) {
          fontSize -= 2;
          name.style.fontSize = `${fontSize}px`;
        }
      }
      const background = card.querySelector(".c-bg");
      if (background.decode) await background.decode();
      else await new Promise((resolve, reject2) => {
        background.onload = resolve;
        background.onerror = reject2;
      });
      await document.fonts.ready;
      const fontEmbedCSS = await getCompatibilityFontEmbedCSS();
      const dataUrl = await toPng(card, { width: COMPATIBILITY_CARD_SIZE.width, height: COMPATIBILITY_CARD_SIZE.height, pixelRatio: 1, cacheBust: false, fontEmbedCSS });
      return await (await fetch(dataUrl)).blob();
    } finally {
      root.remove();
    }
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
    const path3 = type === "compatibility" ? "/images/card-bg/gunghap-bg.png" : "/images/card-bg/saju-zodiac-bg.png";
    try {
      const image = new Image();
      const loaded = new Promise((resolve, reject2) => {
        image.onload = resolve;
        image.onerror = reject2;
      });
      image.src = new URL(path3, document.location.origin).href;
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
  function drawElements(ctx, elements2 = {}, centerX = 540, centerY = 1220, radius = 210) {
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
      ctx.fillText(String(elements2[point.key] || 0), point.x, point.y + 46);
    }
  }
  async function drawCard(ctx, type, data, labels) {
    const accent = type === "compatibility" ? "#a64d5a" : "#365b48";
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = accent;
    ctx.font = `700 48px ${FONT_STACK}`;
    roundedRect(ctx, 300, 145, 480, 96, 48);
    ctx.fillStyle = "#fffaf2";
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.fillText(labels.badge, 540, 207);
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
    ctx.fillStyle = accent;
    ctx.font = `700 34px ${FONT_SANS}`;
    ctx.fillText(labels.watermark, 540, 1840);
  }
  async function createShareCard(type, data, labels) {
    if (type === "compatibility") return createCompatibilityHtmlCard(data, labels);
    if (type === "zodiac") return createZodiacHtmlCard(data, labels);
    if (["newYear", "tojeong", "saju"].includes(type)) return createReadingHtmlCard(type, data, labels);
    const canvas = document.createElement("canvas");
    canvas.width = CARD_SIZE.width;
    canvas.height = CARD_SIZE.height;
    const ctx = canvas.getContext("2d");
    await drawBackground(ctx, type);
    await drawCard(ctx, type, data, labels);
    return new Promise((resolve, reject2) => canvas.toBlob((blob) => blob ? resolve(blob) : reject2(new Error("PNG creation failed")), "image/png"));
  }
  var READING_CARD_CSS = `
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Korean-Variable.woff2") format("woff2-variations");font-weight:500 900;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSansKRLocal;src:url("/fonts/NotoSansKR-Latin-Variable.woff2") format("woff2-variations");font-weight:500 900;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Korean-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7A3,U+D7B0-D7FF}
@font-face{font-family:NotoSerifKRLocal;src:url("/fonts/NotoSerifKR-Latin-Variable.woff2") format("woff2-variations");font-weight:700 900;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
.unse-reading-card,.unse-reading-card *{box-sizing:border-box}
.unse-reading-card{position:relative;display:flex;flex-direction:column;justify-content:center;gap:18px;width:1080px;height:1920px;overflow:hidden;padding:380px 118px 185px;background:linear-gradient(rgba(255,252,245,.08),rgba(255,252,245,.08)),url("/assets/share-card-hanji-bg.png") center/100% 100% no-repeat;color:#282c25;font-family:NotoSansKRLocal,"Noto Sans KR","Malgun Gothic",sans-serif}
.unse-reading-card:before{position:absolute;inset:52px;border:2px solid rgba(216,199,160,.85);border-radius:34px;content:"";pointer-events:none}
.unse-reading-card .r-brand{position:absolute;top:138px;left:50%;transform:translateX(-50%);align-self:center;padding:14px 34px;border:2px solid #d7c295;border-radius:999px;background:rgba(255,250,241,.94);color:#365b48;font-size:30px;font-weight:800;letter-spacing:.04em;white-space:nowrap}
.unse-reading-card .r-title{position:absolute;top:250px;right:118px;left:118px;margin:0;color:#26372d;font-size:60px;font-weight:800;line-height:1.2;text-align:center;overflow-wrap:anywhere;word-break:keep-all}
.unse-reading-card .r-name{position:absolute;top:440px;right:250px;left:250px;margin:0;color:#79633c;font-size:70px;font-weight:800;line-height:1.2;text-align:center;white-space:nowrap}
.unse-reading-card [hidden]{display:none!important}
.unse-reading-card .r-score{display:flex;align-items:baseline;justify-content:center;gap:14px;margin:0;padding:22px 28px;border:2px solid #e2d4b8;border-radius:28px;background:rgba(255,252,245,.88);color:#365b48}
.unse-reading-card .r-score strong{font-family:NotoSerifKRLocal,NotoSansKRLocal,serif;font-size:164px;font-weight:900;line-height:1}
.unse-reading-card .r-score span{font-size:48px;font-weight:700}
.unse-reading-card .r-summary{margin:0;padding:26px 28px;border-left:8px solid #b88a42;border-radius:18px;background:rgba(255,252,245,.88);color:#34352f;font-size:42px;font-weight:600;line-height:1.45;overflow-wrap:anywhere;word-break:keep-all}
.unse-reading-card[data-card-type="saju"] .r-summary{margin-top:48px}
.unse-reading-card .r-tags{display:flex;flex-wrap:wrap;justify-content:center;gap:14px}
.unse-reading-card .r-tags span{padding:14px 20px;border:2px solid #ded1b7;border-radius:999px;background:#fffaf2;color:#4c634f;font-size:32px;font-weight:700}
.unse-reading-card .r-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.unse-reading-card .r-field{min-width:0;min-height:112px;padding:18px 18px;border:2px solid #e1d5bf;border-radius:22px;background:rgba(255,252,245,.88)}
.unse-reading-card .r-field-wide{grid-column:1/-1}
.unse-reading-card .r-field small{display:block;margin-bottom:8px;color:#8a6d3d;font-size:29px;font-weight:700}
.unse-reading-card .r-field strong{display:block;color:#2e3f32;font-size:35px;font-weight:800;line-height:1.3;overflow-wrap:anywhere;word-break:keep-all}
.unse-reading-card .r-elements{display:grid;gap:18px;padding:22px 24px;border:2px solid #e1d5bf;border-radius:24px;background:rgba(255,252,245,.88)}
.unse-reading-card .r-element{display:grid;grid-template-columns:100px 1fr 68px;align-items:center;gap:18px;color:#3b463b;font-size:32px;font-weight:700}
.unse-reading-card .r-track{height:21px;overflow:hidden;border-radius:999px;background:#e7e2d8}
.unse-reading-card .r-track i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#8eaa83,#365b48)}
.unse-reading-card .r-element b{text-align:right}
.unse-reading-card .r-watermark{position:absolute;right:0;bottom:84px;left:0;display:block;width:100%;color:#365b48;font-size:28px;font-weight:700;text-align:center}
`;
  function cleanReadingValue(value2) {
    const text = String(value2 ?? "").trim();
    if (!text || /^(?:undefined|null|nan)$/i.test(text) || /^(?:modal|explore|shareCard|tojeongCopy|newYearCopy)\./i.test(text)) return "";
    return text;
  }
  function createReadingHtmlCard(type, data, labels) {
    const root = document.createElement("div");
    root.className = "unse-reading-capture";
    root.style.cssText = "position:fixed;left:-12000px;top:0;width:1080px;height:1920px;z-index:-1;pointer-events:none";
    root.innerHTML = `<style>${READING_CARD_CSS}</style><article class="unse-reading-card" data-card-type="${type}"><div class="r-brand"></div><h1 class="r-title"></h1><div class="r-name" hidden></div><div class="r-score" hidden><strong></strong><span></span></div><p class="r-summary" hidden></p><div class="r-tags" hidden></div><div class="r-fields" hidden></div><div class="r-elements" hidden></div><footer class="r-watermark"></footer></article>`;
    const card = root.querySelector(".unse-reading-card");
    const setText = (selector3, value2) => {
      card.querySelector(selector3).textContent = cleanReadingValue(value2);
    };
    setText(".r-brand", labels.badge);
    setText(".r-title", data.title);
    setText(".r-watermark", labels.watermark);
    const name = cleanReadingValue(data.name);
    if (name) {
      setText(".r-name", name);
      card.querySelector(".r-name").hidden = false;
    }
    if (Number.isFinite(Number(data.score))) {
      setText(".r-score strong", Number(data.score));
      setText(".r-score span", data.scoreSuffix ?? labels.points ?? "");
      card.querySelector(".r-score").hidden = false;
    }
    const summary = cleanReadingValue(data.headline);
    if (summary) {
      setText(".r-summary", summary);
      card.querySelector(".r-summary").hidden = false;
    }
    const tags2 = (data.keywords || []).map(cleanReadingValue).filter(Boolean).slice(0, 3);
    if (tags2.length) {
      const list = card.querySelector(".r-tags");
      tags2.forEach((value2) => {
        const chip = document.createElement("span");
        chip.textContent = value2.startsWith("#") ? value2 : `#${value2}`;
        list.append(chip);
      });
      list.hidden = false;
    }
    const fields2 = (data.fields || []).filter((item) => cleanReadingValue(item?.value));
    if (fields2.length) {
      const list = card.querySelector(".r-fields");
      fields2.forEach((item) => {
        const field = document.createElement("div");
        field.className = `r-field${/^(?:4대 분야|Four areas|괘|Hexagram|격국|Gyeokguk|월별 흐름|Monthly outlook)$/i.test(cleanReadingValue(item.label)) ? " r-field-wide" : ""}`;
        const label = document.createElement("small");
        label.textContent = cleanReadingValue(item.label);
        const value2 = document.createElement("strong");
        value2.textContent = cleanReadingValue(item.value);
        if (label.textContent) field.append(label);
        field.append(value2);
        list.append(field);
      });
      list.hidden = false;
    }
    const elements2 = (data.elements || []).filter((item) => cleanReadingValue(item?.label));
    if (elements2.length) {
      const list = card.querySelector(".r-elements");
      elements2.forEach((item) => {
        const row = document.createElement("div");
        row.className = "r-element";
        const label = document.createElement("span");
        label.textContent = cleanReadingValue(item.label);
        const track = document.createElement("div");
        track.className = "r-track";
        const fill = document.createElement("i");
        fill.style.width = `${Math.max(0, Math.min(100, Number(item.percent) || 0))}%`;
        track.append(fill);
        const count = document.createElement("b");
        count.textContent = String(Number(item.count) || 0);
        row.append(label, track, count);
        list.append(row);
      });
      list.hidden = false;
    }
    document.body.append(root);
    return (async () => {
      try {
        await document.fonts.ready;
        const dataUrl = await toPng(card, { width: CARD_SIZE.width, height: CARD_SIZE.height, pixelRatio: 1, cacheBust: false });
        return await (await fetch(dataUrl)).blob();
      } finally {
        root.remove();
      }
    })();
  }
  function mountShareCardActions(container, type, data, labels, onNotice) {
    const cardData = type === "zodiac" ? {
      ...data,
      score: Number(container.querySelector(".today-score b")?.textContent || data.score || 0),
      detail: container.querySelector(".today-overview p")?.textContent || data.detail || "",
      keywords: Array.from(container.querySelectorAll(".dream-keywords .dream-keyword")).slice(0, 3).map((item) => item.textContent.trim())
    } : type === "today" ? {
      ...data,
      title: /(?:^|[\s·])(?:undefined|null)(?:$|[\s·]|님)/i.test(String(data?.title || "")) ? labels.today : String(data?.title || "").trim() || labels.today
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
    const languagePrefix = document.location.pathname === "/en" || document.location.pathname.startsWith("/en/") ? "/en" : "";
    const defaultRoute = { today: "/today", zodiac: "/ddi", newYear: "/sinnyeon", tojeong: "/tojeong", saju: "/saju" }[type] || "/";
    const readingUrl = type === "compatibility" ? "https://www.ifortuneguide.com" : new URL(data.shareUrl || `${languagePrefix}${defaultRoute}`, document.location.origin).href;
    const notify = (message) => onNotice ? onNotice(message) : window.alert(message);
    let isSaving = false;
    const download = (blob) => {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1e3);
    };
    const makeFile = async () => new File([await createShareCard(type, cardData, labels)], filename, { type: "image/png" });
    saveButton.addEventListener("click", async (event) => {
      event.preventDefault();
      if (isSaving) return;
      isSaving = true;
      const originalLabel = labels.save;
      const pageX = window.scrollX;
      const pageY = window.scrollY;
      const modal = container.closest(".modal");
      const modalX = modal?.scrollLeft ?? 0;
      const modalY = modal?.scrollTop ?? 0;
      let notice;
      saveButton.textContent = type === "compatibility" ? "\uC800\uC7A5 \uC911..." : labels.saving || labels.save;
      try {
        download(await createShareCard(type, cardData, labels));
        notice = labels.saved;
      } catch {
        notice = labels.failed;
      } finally {
        saveButton.textContent = originalLabel;
        isSaving = false;
        if (modal && (modal.scrollLeft !== modalX || modal.scrollTop !== modalY)) {
          modal.scrollLeft = modalX;
          modal.scrollTop = modalY;
        }
        if (window.scrollX !== pageX || window.scrollY !== pageY) window.scrollTo(pageX, pageY);
      }
      notify(notice);
    });
    shareButton.addEventListener("click", async () => {
      if (type !== "compatibility" && shareButton.disabled) return;
      const originalLabel = labels.share;
      if (type !== "compatibility") {
        shareButton.disabled = true;
        shareButton.textContent = labels.sharing || originalLabel;
      }
      try {
        const file = await makeFile();
        if (navigator.canShare?.({ files: [file] }) && navigator.share) {
          await navigator.share({ files: [file], title: labels.badge, text: labels.shareText, url: readingUrl });
          return;
        }
        download(file);
        try {
          await navigator.clipboard.writeText(readingUrl);
        } catch {
          const area = document.createElement("textarea");
          area.value = readingUrl;
          area.style.cssText = "position:fixed;opacity:0";
          document.body.append(area);
          area.select();
          document.execCommand("copy");
          area.remove();
        }
        notify(labels.fallback);
      } catch (error) {
        if (error?.name !== "AbortError") notify(labels.failed);
      } finally {
        if (type !== "compatibility") {
          shareButton.textContent = originalLabel;
          shareButton.disabled = false;
        }
      }
    });
    actions.append(saveButton, shareButton);
    const doneButton = container.querySelector("#newYearDone,#tojeongDone,#readingDone,#zodiacDone");
    if (doneButton) doneButton.before(actions);
    else container.append(actions);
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
