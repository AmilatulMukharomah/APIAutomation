import fetch from "node-fetch";
import { expect } from "chai";
import Ajv from "ajv";
import schema_login from "../schema/loginSchema.js";
import schema_user from "../schema/getUserSchema.js";

describe("API Test Suite - Login dan Get Users", function() {
    const baseUrl = "https://belajar-bareng.onrender.com";
    
    // Variabel ini akan menjembatani data antara test pertama dan kedua
    let authToken = ""; 

    // ---------------------------------------------------------
    // TEST 1: POST Login untuk mendapatkan Token
    // ---------------------------------------------------------
    it("POST - Login Admin", async function() {
        const loginAdmin = {
            "username": "admin",
            "password": "admin"   
        };

        const response = await fetch(`${baseUrl}/api/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(loginAdmin)
        });

        // Assertion 1: Validasi status code
        expect(response.status, 'Login gagal!').to.equal(200);

        const responseData = await response.json();
        
        // Assertion 2: Pastikan token ada di response body
        expect(responseData, 'Response harus memiliki property token').to.have.property('token');
        
        // Simpan token ke variabel global
        authToken = responseData.token;

        const ajv = new Ajv()
        const cekcek = ajv.compile(schema_login)
        const hasil_validasi = cekcek(responseData)

        expect(hasil_validasi, 'schema login ada yang salah').to.be.true;
    });

    // ---------------------------------------------------------
    // TEST 2: GET Users menggunakan Token dari Test 1
    // ---------------------------------------------------------
    it("GET - menampilkan users", async function() {
        // Assertion pengaman: Pastikan token sudah terisi dari test sebelumnya
        expect(authToken, "Token kosong! Pastikan test POST Login berhasil.").to.not.be.empty;

        const response = await fetch(`${baseUrl}/api/users`, {
            method: "GET",
            headers: {
                // Gunakan backtick (`) untuk menyisipkan variabel ke dalam string
                "Authorization": `Bearer ${authToken}` 
            }
        });

        // Assertion 1: Validasi status code
        expect(response.status, 'Gagal mengambil data users. Harusnya 200').to.equal(200);
        
        const ajv = new Ajv()
        const data = await response.json();
        const cekcek = ajv.compile(schema_user)
        const hasil_validasi = cekcek(data)

        expect(hasil_validasi).to.be.true
    });

});