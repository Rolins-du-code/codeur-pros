/**@type {import{tailwindcss}.config} */

module.exports = {
    content: ["./src/**/*.{js,ts,jsx,tsx}"],
    theme: {

        colors: {
            white: "#ffff",
            primary: {
                200: "#efeffc",
                300: "#cfd0f6",
                400: "#7f81e8",
                default: "#5F62E2",
                600: "#5658CB"
            },

                secondary: {
                200: "#eaf8f4",
                300: "#bfe9de",
                400: "#56c4a7",
                default: "#2AB691",
                600: "26A482"
            },

                gray: {
                400: "#f2f2f2",
                500: "#e5e5e5",
                600: "#b2b2b2",
                700: "#808080",
                800: "3333333",
                default: "#1D1D1D",
                
            },
            alert: {
                danger: "#FF4E4E",
                success: "#90DA1",
                warning: "#FEB72F",

            }
        },

        fontSize: {
            '8xl': [
                '120px',
                 {
                lineHeight: '120px',
                letterSpacing: '-6',
                fontWeight: '500',
            },
        ],

            '7xl': [
                '72px',
                 {
                lineHeight: '80px',
                letterSpacing: '-4.5px',
                fontWeight: '600',
            },
        ],
            '6xl': [
                '55px',
                 {
                lineHeight: '60px',
                letterSpacing: '-2.5px',
                fontWeight: '500',
            },
        ],

            '5xl': [
                '40px',
                 {
                lineHeight: '54px',
                letterSpacing: '-1.06',
                fontWeight: '500',
            },
        ],

            '4xl': [
                '36px',
                 {
                lineHeight: '44px',
                letterSpacing: '-1.2',
                fontWeight: '500',
            },
        ],

            '3xl': [
                '28px',
                 {
                lineHeight: '34px',
                letterSpacing: '-0.119',
                fontWeight: '500',
            },
        ],

           '2xl': [
                '24px',
                 {
                lineHeight: '30px',
                letterSpacing: '-1',
                fontWeight: '400',
            },
        ],

            'xl': [
                '24px',
                 {
                lineHeight: '30px',
                letterSpacing: '-1',
                fontWeight: '400',
            },
        ],

            lg: [
                '21px',
                 {
                lineHeight: '30px',
                letterSpacing: '-0.00911',
                fontWeight: '400',
            },
        ],

            base: [
                '17px',
                 {
                lineHeight: '25px',
                letterSpacing: '-0.0000790',
                fontWeight: '400',
            },
        ],

            sm: [
                '15px',
                 {
                lineHeight: '23px',
                letterSpacing: '-0.00002384',
                fontWeight: '400',
            },
        ],

            caption1: [
                '20px',
                 {
                lineHeight: '20px',
                letterSpacing: '-0.00023',
                fontWeight: '400',
            },
        ],

            caption2: [
                '24px',
                 {
                lineHeight: '20px',
                letterSpacing: '-0.119',
                fontWeight: '400',
            },
        ],

            caption3: [
                '16px',
                 {
                lineHeight: '18px',
                letterSpacing: '-0.5',
                fontWeight: '400',
            },
        ],

            caption4: [
                '11px',
                 {
                lineHeight: '13px',
                letterSpacing: '-0.200002988',
                fontWeight: '400',
            },
        ],
        
        },
        borderRadius: {
            DEFAULT: "10px",
        },
        extend: {},
    },
    Plugins: [],
};