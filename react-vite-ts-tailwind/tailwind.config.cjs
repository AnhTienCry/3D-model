module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Poppins"', 'sans-serif'], // Hoặc font bạn thích
      },
      colors: {
        // 1. Nền & Chữ
        bg: {
          light: '#F5F5F5',      // Nền chính xám nhạt
          white: '#FFFFFF',      // Nền thẻ trắng
          dark: '#1E1E1E',       // Panel đen bên phải
          'dark-card': '#282828',// Card con trong panel đen
        },
        text: {
          primary: '#1D1D1D',    // Chữ đen đậm
          secondary: '#888888',  // Chữ xám
          light: '#FFFFFF',      // Chữ trắng
          muted: '#5E5E5E',      // Chữ mờ trên nền tối
        },

        // 2. Màu chỉ số sức khỏe (Theme colors)
        sugar: {
          text: '#F89451',     // Cam
          bg: '#FFF0E6',       // Cam nhạt
          chart: '#F3A53F',
        },
        heart: {
          text: '#E95D5C',     // Hồng/Đỏ
          bg: '#FFF0F0',       // Hồng nhạt
          chart: '#FF6B6B',
        },
        blood: {
          text: '#478F96',     // Xanh Teal
          bg: '#E0F9FB',       // Xanh nhạt
          chart: '#81E5DB',
        },

        // 3. Màu điểm nhấn (Accent)
        accent: {
          orange: '#D08726',   // Logo, Icon active
          green: '#90DF9E',    // Nút "You're Healthy"
          indicator: '#E2798E',// Vòng tròn trên body 3D
        }
      },
      borderRadius: {
        '4xl': '32px', // Bo góc lớn cho khung chính
        '5xl': '40px', // Bo góc cực lớn cho panel đen
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(0,0,0,0.05)',
      }
    },
  },
  plugins: [],
}
