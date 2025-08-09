    document.addEventListener('DOMContentLoaded', function() {
      
      // Slider functionality
      const slider = document.getElementById('category-slider');
      const prevBtn = document.getElementById('slider-prev');
      const nextBtn = document.getElementById('slider-next');
      const dots = document.querySelectorAll('.slider-dot');
      
      let currentSlide = 0;
      const itemsPerSlide = 4; // Number of items visible per slide
      const totalItems = document.querySelectorAll('.category-btn').length;
      const maxSlides = Math.ceil(totalItems / itemsPerSlide) - 1;
      
      function updateSlider() {
        const translateX = -(currentSlide * (100 / Math.ceil(totalItems / itemsPerSlide)));
        gsap.to(slider, {
          x: `${translateX}%`,
          duration: 0.5,
          ease: "power2.out"
        });
        
        // Update dots
        dots.forEach((dot, index) => {
          if (index === currentSlide) {
            dot.classList.remove('bg-gray-300');
            dot.classList.add('bg-black');
          } else {
            dot.classList.remove('bg-black');
            dot.classList.add('bg-gray-300');
          }
        });
        
        // Update button states
        prevBtn.style.opacity = currentSlide === 0 ? '0.5' : '1';
        nextBtn.style.opacity = currentSlide === maxSlides ? '0.5' : '1';
      }
      
      // Previous slide
      prevBtn.addEventListener('click', function() {
        if (currentSlide > 0) {
          currentSlide--;
          updateSlider();
          
          // Button animation
          gsap.to(this, {
            scale: 0.9,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: "power2.inOut"
          });
        }
      });
      
      // Next slide
      nextBtn.addEventListener('click', function() {
        if (currentSlide < maxSlides) {
          currentSlide++;
          updateSlider();
          
          // Button animation
          gsap.to(this, {
            scale: 0.9,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: "power2.inOut"
          });
        }
      });
      
      // Dot navigation
      dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
          currentSlide = index;
          updateSlider();
          
          // Dot animation
          gsap.to(this, {
            scale: 1.2,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: "power2.inOut"
          });
        });
      });
      
      // Auto-slide functionality (optional)
      let autoSlideInterval;
      
      function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
          if (currentSlide < maxSlides) {
            currentSlide++;
          } else {
            currentSlide = 0;
          }
          updateSlider();
        }, 5000); // Change slide every 5 seconds
      }
      
      function stopAutoSlide() {
        clearInterval(autoSlideInterval);
      }
      
      // Start auto-slide
      startAutoSlide();
      
      // Pause auto-slide on hover
      const categorySection = document.getElementById('category-section');
      categorySection.addEventListener('mouseenter', stopAutoSlide);
      categorySection.addEventListener('mouseleave', startAutoSlide);
      
      // Initial page load animations
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      
      tl.from("#foodly-bar", { 
        y: -30, 
        opacity: 0, 
        duration: 0.6 
      })
      .from("#category-section", { 
        y: 30, 
        opacity: 0, 
        duration: 0.6 
      }, "-=0.3")
      .from("#food-details", { 
        y: 30, 
        opacity: 0, 
        duration: 0.6 
      }, "-=0.4")
      .from("#pairings-section", { 
        y: 30, 
        opacity: 0, 
        duration: 0.6 
      }, "-=0.4")
      .from("#order-sidebar", { 
        x: 30, 
        opacity: 0, 
        duration: 0.6 
      }, "-=0.5");

      // Stagger animation for category buttons
      gsap.from(".category-btn", {
        y: 20,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "power2.out",
        delay: 0.5
      });

      // Category button interactions
      const categoryBtns = document.querySelectorAll('.category-btn');
      categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
          // Stop auto-slide when user interacts
          stopAutoSlide();
          
          categoryBtns.forEach(b => {
            b.classList.remove('active', 'bg-black', 'text-white');
            b.classList.add('bg-gray-100', 'text-gray-700');
          });
          this.classList.add('active', 'bg-black', 'text-white');
          this.classList.remove('bg-gray-100', 'text-gray-700');
          
          gsap.fromTo(this, { scale: 0.95 }, { scale: 1, duration: 0.2, ease: "back.out(1.7)" });
          
          // Restart auto-slide after 3 seconds
          setTimeout(startAutoSlide, 3000);
        });
        
        // Hover animations
        btn.addEventListener('mouseenter', function() {
          if (!this.classList.contains('active')) {
            gsap.to(this, { scale: 1.05, duration: 0.2 });
          }
        });
        
        btn.addEventListener('mouseleave', function() {
          if (!this.classList.contains('active')) {
            gsap.to(this, { scale: 1, duration: 0.2 });
          }
        });
      });

      // Size button interactions
      const sizeBtns = document.querySelectorAll('.size-btn');
      sizeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
          sizeBtns.forEach(b => {
            b.classList.remove('active', 'bg-black', 'text-white');
            b.classList.add('bg-gray-100', 'text-gray-700');
          });
          this.classList.add('active', 'bg-black', 'text-white');
          this.classList.remove('bg-gray-100', 'text-gray-700');
          gsap.fromTo(this, { scale: 0.95 }, { scale: 1, duration: 0.2, ease: "back.out(1.7)" });
        });
      });

      // Quantity controls
      let quantity = 1;
      const qtyDisplay = document.getElementById('quantity');
      const qtyMinus = document.getElementById('qty-minus');
      const qtyPlus = document.getElementById('qty-plus');

      qtyMinus.addEventListener('click', function() {
        if (quantity > 1) {
          quantity--;
          qtyDisplay.textContent = quantity;
          gsap.fromTo(qtyDisplay, { scale: 1.2 }, { scale: 1, duration: 0.2 });
        }
      });

      qtyPlus.addEventListener('click', function() {
        quantity++;
        qtyDisplay.textContent = quantity;
        gsap.fromTo(qtyDisplay, { scale: 1.2 }, { scale: 1, duration: 0.2 });
      });

      // Add to order button animation
      const addToOrderBtn = document.getElementById('add-to-order');
      addToOrderBtn.addEventListener('click', function() {
        gsap.to(this, {
          scale: 0.95,
          duration: 0.1,
          yoyo: true,
          repeat: 1,
          ease: "power2.inOut"
        });
      });

      // Initialize slider
      updateSlider();
    });


        document.addEventListener('DOMContentLoaded', function() {
            const categoryContainer = document.getElementById('category-container');
            let isDown = false;
            let startX;
            let scrollLeft;

            categoryContainer.addEventListener('mousedown', (e) => {
                isDown = true;
                categoryContainer.classList.add('active');
                startX = e.pageX - categoryContainer.offsetLeft;
                scrollLeft = categoryContainer.scrollLeft;
                e.preventDefault();
            });

            categoryContainer.addEventListener('mouseleave', () => {
                isDown = false;
                categoryContainer.classList.remove('active');
            });

            categoryContainer.addEventListener('mouseup', () => {
                isDown = false;
                categoryContainer.classList.remove('active');
            });

            categoryContainer.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                e.preventDefault();
                const x = e.pageX - categoryContainer.offsetLeft;
                const walk = (x - startX) * 2;
                categoryContainer.scrollLeft = scrollLeft - walk;
            });

            const categoryBtns = document.querySelectorAll('.category-btn');
            categoryBtns.forEach(btn => {
                btn.addEventListener('click', function(e) {
                    if (categoryContainer.classList.contains('active')) {
                        e.preventDefault();
                        return;
                    }
                    
                    categoryBtns.forEach(b => {
                        b.classList.remove('active', 'bg-black', 'text-white');
                        b.classList.add('bg-gray-100', 'text-gray-700');
                    });
                    
                    this.classList.add('active', 'bg-black', 'text-white');
                    this.classList.remove('bg-gray-100', 'text-gray-700');
                });
            });
            
            const qtyMinus = document.getElementById('qty-minus');
            const qtyPlus = document.getElementById('qty-plus');
            const quantity = document.getElementById('quantity');
            
            qtyMinus.addEventListener('click', function() {
                let currentQty = parseInt(quantity.textContent);
                if (currentQty > 1) {
                    quantity.textContent = currentQty - 1;
                }
            });
            
            qtyPlus.addEventListener('click', function() {
                let currentQty = parseInt(quantity.textContent);
                quantity.textContent = currentQty + 1;
            });
        });