document.addEventListener('DOMContentLoaded', function(){
	// Inject a shared header and footer so nav markup is centrally managed
	function renderShell(){
		const headerHTML = `
		<header class="site-header" id="site-header">
			<div class="container header-inner">
				<a href="index.html" class="logo">ExpenseTracker</a>
				<nav class="nav">
					<button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
					<ul class="nav-list">
						<li><a class="nav-link" href="index.html">Home</a></li>
						<li><a class="nav-link" href="about.html">About</a></li>
						<li><a class="nav-link" href="login.html">Login</a></li>
					</ul>
				</nav>
			</div>
		</header>`;

		const footerHTML = `
		<footer class="site-footer" id="site-footer">
			<div class="container footer-inner">
				<p>&copy; 2026 ExpenseTracker — Built with HTML, CSS, and JavaScript.</p>
			</div>
		</footer>`;

		if(!document.getElementById('site-header')) document.body.insertAdjacentHTML('afterbegin', headerHTML);
		if(!document.getElementById('site-footer')) document.body.insertAdjacentHTML('beforeend', footerHTML);
	}

	renderShell();

	// Navigation behavior (toggle, in-page smooth scroll, outside-click close, active link)
	const navToggle = document.querySelector('.nav-toggle');
	const navList = document.querySelector('.nav-list');
	const navLinks = Array.from(document.querySelectorAll('.nav-link'));
	if(navToggle && navList){
		navToggle.addEventListener('click', ()=>{
			const isOpen = navList.classList.toggle('open');
			navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
		});

		navLinks.forEach(link=>{
			const href = link.getAttribute('href');
			if(href && href.startsWith('#')){
				link.addEventListener('click', e=>{
					e.preventDefault();
					const id = href.slice(1);
					const target = document.getElementById(id);
					if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
					navList.classList.remove('open');
					navToggle.setAttribute('aria-expanded', 'false');
				});
			}
		});

		document.addEventListener('click', (ev)=>{
			if(!navList.classList.contains('open')) return;
			const path = ev.composedPath ? ev.composedPath() : (ev.path || []);
			const withinNav = path.includes(navList);
			const withinToggle = path.includes(navToggle);
			if(!withinNav && !withinToggle){
				navList.classList.remove('open');
				navToggle.setAttribute('aria-expanded', 'false');
			}
		});

		// Mark active nav item based on current file
		const current = (window.location.pathname.split('/').pop() || 'index.html');
		navLinks.forEach(link => {
			const href = link.getAttribute('href');
			link.classList.toggle('active', href === current || (href === 'index.html' && current === ''));
		});
	}

	// Login form handling (only present on login page)
	const form = document.getElementById('loginForm');
	const user = document.getElementById('user');
	const pass = document.getElementById('password');
	const toggle = document.querySelector('.toggle-pass');
	const remember = document.getElementById('remember');

	if(form){
		requestAnimationFrame(()=> form.classList.add('enter'));

		// Populate remembered user
		const saved = localStorage.getItem('rememberedUser');
		if(saved && user){ user.value = saved; if(remember) remember.checked = true }

		// Toggle password visibility
		if(toggle && pass){
			toggle.addEventListener('click', ()=>{
				const isPassword = pass.type === 'password';
				pass.type = isPassword ? 'text' : 'password';
				toggle.textContent = isPassword ? 'Hide' : 'Show';
			});
		}

		// Animate checkbox briefly on change
		if(remember){
			remember.addEventListener('change', ()=>{
				const mark = remember.nextElementSibling; // .checkmark
				if(!mark) return;
				mark.classList.add('pulse');
				setTimeout(()=> mark.classList.remove('pulse'), 350);
			});
		}

		// Simple form handling
		form.addEventListener('submit', (e)=>{
			e.preventDefault();
			const u = user.value.trim();
			const p = pass.value;
			if(!u){ user.focus(); return alert('Please enter username or email.') }
			if(!p){ pass.focus(); return alert('Please enter your password.') }

			if(remember && remember.checked){ localStorage.setItem('rememberedUser', u) }
			else { localStorage.removeItem('rememberedUser') }

			// Simulate successful submission
			alert('Logged in as: ' + u);
			form.reset();
			if(pass) pass.type = 'password'; if(toggle) toggle.textContent = 'Show';
		});
	}
});

