/**
 * Script Name: Cpf Validate JavaScript 
 * Description:  This Javascript file did to create a validate the CPF digit.
 * Version:     0.0.1
 * Author:      AirSistemasWeb [Andre Avila]
 * Author URI:  https://airsistemasweb.com.br
 * License:     GPLv2
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: Cpf Validate
 * Domain Path: /languages this is (disabled) 
 */

//Class Start
class CpfClassValidate {

    constructor(CpfToInput) {
        this.CpfToValidate = CpfToInput;
        this.CpfVarCalculateOne = '';
        this.CpfVarCalculateTwo = '';
    }

    get CpfResultVerify() { return this.CpfExecValidate() }

    CpfExecValidate() {
        var CpfRemoveCharsetInvalid = this.CpfRemoveCharsetInvalid(this.CpfToValidate);
        if (CpfRemoveCharsetInvalid === true) {
            var CpfFilterAlpha = this.CpfFilterAlpha(this.CpfToValidate);
        } else {
            return CpfRemoveCharsetInvalid;
        }
        if (CpfFilterAlpha === true) {
            var CpfInvalidInput = this.CpfInvalidInput(this.CpfToValidate);
        } else {
            return CpfFilterAlpha;
        }
        if (CpfInvalidInput === true) {
            var CpfValidObject = this.CpfValidObject(this.CpfToValidate);
        } else {
            return CpfInvalidInput;
        }
        if (CpfValidObject === true) {
            var CpfCalculateOne = this.CpfCalculateOne(this.CpfToValidate);
        } else {
            return CpfValidObject;
        }
        if (CpfCalculateOne === true) {
            var CpfCalculateTwo = this.CpfCalculateTwo(this.CpfToValidate);
        } else {
            return CpfCalculateOne;
        }
        if (CpfCalculateTwo === true) {
            var CpfCheckDigit = this.CpfCheckDigit(this.CpfToValidate, this.CpfVarCalculateOne, this.CpfVarCalculateTwo);
        } else {
            return CpfCalculateTwo;
        }
        if (CpfCheckDigit === true) {
            return true;
        } else {
            return false;
        }
    }

    CpfRemoveCharsetInvalid(CpfStr) {
        for (let i = 0; i < CpfStr.length; i++) {
            const _digit_ = CpfStr.substr(i, 1);
            if (_digit_ == "." || _digit_ == "-") {
                CpfStr = CpfStr.replace(".", "");
                CpfStr = CpfStr.replace("-", "");
            }
        }
        if (this.CpfValidDigiCount(CpfStr)) {
            this.CpfToValidate = CpfStr;
            return true;
        } else {
            return false;
        }
    }

    CpfFilterAlpha(CpfNumber) {
        let cpfresult = '';
        CpfNumber = CpfNumber.split('');
        for (let i = 0; i < CpfNumber.length; i++) {
            if (CpfNumber[i] >= 0 && CpfNumber[i] <= 9) {
                cpfresult += CpfNumber[i];
            }
        }
        if (this.CpfValidDigiCount(cpfresult)) {
            return true;
        } else {
            return false;
        }
    }

    CpfValidDigiCount(CpfStr) {
        if (CpfStr.length == 11) {
            return true;
        } else {
            return false;
        }
    }

    CpfInvalidInput(CpfStr) {
        switch (CpfStr) {
            case "00000000000":
            case "11111111111":
            case "22222222222":
            case "33333333333":
            case "44444444444":
            case "55555555555":
            case "66666666666":
            case "77777777777":
            case "88888888888":
            case "99999999999":
                return false;
                break;
            default:
                return true;
        }
    }

    CpfValidObject(CpfStr) {
        let CpfStrarray = CpfStr.split("");
        if (CpfStrarray instanceof Array) {
            if (CpfStrarray.length == 11) {
                return true;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    CpfCalculateOne(CpfStr) {
        let a = new Array;
        let b = new Number;
        let c = 11;
        let x = '';
        for (let i = 0; i < CpfStr.length; i++) {
            a[i] = CpfStr.charAt(i);
            if (i < 9) {
                b += (a[i] * --c);
            }
        }
        if ((x = (11) - (b % 11)) > 9) {
            a[9] = 0;
        } else {
            a[9] = x;
        }
        this.CpfVarCalculateOne = a[9];
        return true;
    }

    CpfCalculateTwo(CpfStr) {
        let x = new Array;
        let y = new Number;
        let z = 12;
        let w = '';
        for (let j = 0; j < CpfStr.length - 1; j++) {
            x[j] = CpfStr.charAt(j);
            if (j < 11) {
                y += (x[j] * --z);
            }
        }
        if ((w = (11) - (y % 11)) > 9) {
            x[10] = 0;
        } else {
            x[10] = w;
        }
        this.CpfVarCalculateTwo = x[10];
        return true;
    }

    CpfCheckDigit(CpfStr, CpfStrone, CpfStrtwo) {
        if ((CpfStr.substr(-2, 1) == CpfStrone) && (CpfStr.substr(-1, 1) == CpfStrtwo)) {
            return true;
        } else {
            return false;
        }
    }
}
//End of Class.