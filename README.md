# CPF VALIDATOR

CPF VALIDATOR is a JavaScript file to implement and creating Validations CPF in your project.
The `CPF` is a register personal especific brazilian, with name CPF (Register Fisical Personal).
I create a Class in Javascript with especifics to validation from CPF, contains a calculate especific to validation this is number.
The digit's verifications are responsable through the validation the rest of the number.
We it is simples methods simles to remove charset type `.` (dot) and  `-` (ifem) from the string, before executing the calculate there's digit's verifications.
The checking of validade to CPF is current in 2(two) numbers final `string` in the calculate.

# INSTRUCTIONS GENERALS THIS SCRIPT


  - Valida numero CPF (Cadastro de Pessoas Físicas).
  - Calculo de validacao dos digitos verificadores do CPF (2 ultimos numeros).
  - Validar primeiro digito verificador (esquerda para direita) nas referencias: 10 9 8 7 6 5 4 3 2 
  - Multiplica-se cada digito por cada referencia seguindo a ordem (esquerda para direita).
  - Soma-se os resultados e divide-se por 11.
  - Subtrai-se o resto desta divisao por 11.
  - Se o resultado for >= 10 o valor do digito sera 0 (zero).
  - Teremos o primeiro digito verificador de validacao do CPF.
  - Validar o segundo digito verrificador (esquerda para direita) agora nas referencias 11 10 9 8 7 6 5 4 3 2 
  - Multiplica-se cada digito por cada referencia seguindo a mesma ordem (esquerda para direita) agora com o primeiro digito calculado.
  - Soma-se os resultados e divide-se por 11.
  - Subtrai-se o resto desta divisao por 11.
  - Se o resultado for >= 10 o valor do digito sera 0 (zero).
  - Numeros sequenciais nao sao aceitos pelo CPF (Cadastro de Pessoas Físicas).
  - Mesmo que validados pelos calculos do algoritimo.
  - Formato de entrada aceito: 999.999.999-99 onde (9 = digito).


**Note:** this code is a treinament from JavaScript and not use this code to fraude or outras travessuras que serão de sua responsabilidade exclusiva. Não me responsabiliso por nada que venha a acontecer de forma alguma sobre a implementação deste código em qualquer que seja a sua aplicação.

**License** [ production build ] [ https://airsistemasweb.com.br ]

## Example Usage in you html

```js
<script type="text/javascript">
    var CpfValidate = new CpfClassValidate(CpfToInput);
    var result = CpfValidate.CpfResultVerify;
    console.log("The result: " + result);
</script>
```

## THIS IS ESTRUCT FOLDERS AND FILES EXISTING THIS REPO
.
├── CPFValidate.js
└── README.md

0 directories, 2 files

**The end**
