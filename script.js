// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página carregada - Inicializando sistema de login');
    
    // Elementos do formulário
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const loginBtn = document.getElementById('loginBtn');
    const rememberMeCheck = document.getElementById('rememberMe');
    const forgotPasswordLink = document.getElementById('forgotPassword');
    const googleLoginBtn = document.getElementById('googleLogin');
    const facebookLoginBtn = document.getElementById('facebookLogin');
    const signupLink = document.getElementById('signupLink');
    
    // Verificar se todos os elementos foram encontrados
    if (!loginForm || !emailInput || !passwordInput) {
        console.error('Elementos essenciais não encontrados!');
        return;
    }
    
    console.log('Todos os elementos encontrados - Sistema inicializado');
    
    // ===== EVENT LISTENERS =====
    
    // Submit do formulário
    loginForm.addEventListener('submit', handleLogin);
    
    // Toggle da senha
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', function(e) {
            e.preventDefault();
            togglePassword();
        });
    }
    
    // Validação em tempo real
    emailInput.addEventListener('blur', validateEmail);
    passwordInput.addEventListener('blur', validatePassword);
    
    // Limpar erros ao digitar
    emailInput.addEventListener('input', function() {
        clearError('email');
    });
    
    passwordInput.addEventListener('input', function() {
        clearError('password');
    });
    
    // Forgot password
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            handleForgotPassword();
        });
    }
    
    // Social logins
    if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', function() {
            handleSocialLogin('Google');
        });
    }
    
    if (facebookLoginBtn) {
        facebookLoginBtn.addEventListener('click', function() {
            handleSocialLogin('Facebook');
        });
    }
    
    // Signup link
    if (signupLink) {
        signupLink.addEventListener('click', function(e) {
            e.preventDefault();
            showToast('Redirecionando para cadastro...', 'info');
        });
    }
    
    // ===== FUNÇÕES =====
    
    function handleLogin(e) {
        e.preventDefault();
        console.log('Tentativa de login iniciada');
        
        // Validar campos
        const emailValid = validateEmail();
        const passwordValid = validatePassword();
        
        if (!emailValid || !passwordValid) {
            showToast('Por favor, corrija os erros nos campos.', 'error');
            return;
        }
        
        // Simular login
        performLogin();
    }
    
    function validateEmail() {
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            showError('email', 'Email é obrigatório');
            return false;
        }
        
        if (!emailRegex.test(email)) {
            showError('email', 'Digite um email válido');
            return false;
        }
        
        clearError('email');
        return true;
    }
    
    function validatePassword() {
        const password = passwordInput.value;
        
        if (!password) {
            showError('password', 'Senha é obrigatória');
            return false;
        }
        
        if (password.length < 6) {
            showError('password', 'Senha deve ter pelo menos 6 caracteres');
            return false;
        }
        
        clearError('password');
        return true;
    }
    
    function showError(field, message) {
        const errorElement = document.getElementById(field + 'Error');
        const inputElement = document.getElementById(field);
        
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.color = '#e74c3c';
        }
        
        if (inputElement) {
            inputElement.style.borderColor = '#e74c3c';
        }
    }
    
    function clearError(field) {
        const errorElement = document.getElementById(field + 'Error');
        const inputElement = document.getElementById(field);
        
        if (errorElement) {
            errorElement.textContent = '';
        }
        
        if (inputElement) {
            inputElement.style.borderColor = '#e1e1e1';
        }
    }
    
    function togglePassword() {
        const type = passwordInput.type === 'password' ? 'text' : 'password';
        passwordInput.type = type;
        
        const icon = togglePasswordBtn.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        }
    }
    
    function performLogin() {
        // Mostrar loading
        setLoading(true);
        
        const email = emailInput.value;
        const password = passwordInput.value;
        
        console.log('Realizando login para:', email);
        
        // Simular delay de requisição
        setTimeout(function() {
            // Simular validação (você pode alterar isso)
            if (email === 'admin@testebarbearia.com' && password === '123456') {
                showToast('Login realizado com sucesso!', 'success');
                console.log('Login bem-sucedido');
                
                // Simular redirecionamento
                setTimeout(function() {
                    showToast('Redirecionando...', 'info');
                    // window.location.href = '/dashboard';
                }, 1500);
                
            } else {
                showToast('Email ou senha incorretos. Tente: admin@testebarbearia.com / 123456', 'error');
                console.log('Credenciais inválidas');
            }
            
            setLoading(false);
        }, 2000);
    }
    
    function setLoading(loading) {
        const btnText = loginBtn.querySelector('.btn-text');
        const spinner = loginBtn.querySelector('.loading-spinner');
        
        if (loading) {
            loginBtn.classList.add('loading');
            loginBtn.disabled = true;
            if (btnText) btnText.style.display = 'none';
            if (spinner) spinner.style.display = 'inline-block';
        } else {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
            if (btnText) btnText.style.display = 'inline';
            if (spinner) spinner.style.display = 'none';
        }
    }
    
    function handleForgotPassword() {
        const email = prompt('Digite seu email para recuperação de senha:');
        if (email) {
            showToast('Email de recuperação enviado para: ' + email, 'success');
        }
    }
    
    function handleSocialLogin(provider) {
        showToast('Redirecionando para login com ' + provider + '...', 'info');
        console.log('Login social com', provider);
    }
    
    function showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        if (!toast) return;
        
        // Limpar classes anteriores
        toast.className = 'toast';
        toast.classList.add(type);
        
        // Definir mensagem
        toast.textContent = message;
        
        // Mostrar toast
        toast.classList.add('show');
        
        // Ocultar após 4 segundos
        setTimeout(function() {
            toast.classList.remove('show');
        }, 4000);
    }
    
    // ===== INICIALIZAÇÃO =====
    console.log('Sistema de login totalmente carregado e funcionando!');
    showToast('Sistema carregado! Use admin@testebarbearia.com / 123456 para testar', 'info');
});
