(function(){
      const links = document.querySelectorAll('a[href^="#"]');
      links.forEach(a=>{
        a.addEventListener('click', (e)=>{
          const target = document.querySelector(a.getAttribute('href'));
          if(!target) return;
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth', block:'start'});
        });
      });
    })();

    
    (function(){
      const texts = [
        "I build interactive web experiences that look simple — but speak volumes.",
        "I blend clean design with subtle animations.",
        "Performance-first, creative-minded."
      ];
      const el = document.getElementById('typed');
      let i = 0, char = 0, forward = true, idx = 0;

      function tick(){
        const txt = texts[idx];
        if(forward){
          char++;
          if(char >= txt.length){ forward=false; setTimeout(tick, 1400); return; }
        } else {
          char--;
          if(char <= 0){ forward = true; idx = (idx+1) % texts.length; setTimeout(tick, 400); return; }
        }
        el.textContent = txt.slice(0,char);
        setTimeout(tick, forward ? 30 : 18);
      }
      tick();
    })();

  
    (function(){
      const timelineItems = document.querySelectorAll('.timeline-item');
      const observer = new IntersectionObserver((entries)=>{
        entries.forEach(ent=>{
          if(ent.isIntersecting){
            ent.target.classList.add('revealed');
            observer.unobserve(ent.target);
          }
        });
      },{threshold:0.14, rootMargin:'0px 0px -40px 0px'});

      // Observe timeline
      document.querySelectorAll('.timeline-item').forEach(n => observer.observe(n));

      // Skills Cards Animation
      const skillCards = document.querySelectorAll('.skill-card');
      const toolTags = document.querySelectorAll('.tool-tag');
      
      const skillsObserver = new IntersectionObserver((entries)=>{
        entries.forEach(e=>{
          if(e.isIntersecting){
            // Animate skill cards with staggered delay
            skillCards.forEach((card, i)=>{
              const delay = card.getAttribute('data-delay') || i * 100;
              setTimeout(()=>{
                card.classList.add('revealed');
              }, delay);
            });
            
            // Animate tool tags with staggered delay
            toolTags.forEach((tag, i)=>{
              const delay = tag.getAttribute('data-delay') || (1000 + i * 50);
              setTimeout(()=>{
                tag.classList.add('revealed');
              }, delay);
            });
            
            skillsObserver.disconnect();
          }
        });
      }, {threshold:0.1});
      
      const skillsSection = document.getElementById('skills');
      if(skillsSection) skillsObserver.observe(skillsSection);
    })();

    
    (function(){
      const form = document.getElementById('contactForm');
      const sendBtn = document.getElementById('sendBtn');
      const result = document.getElementById('formResult');

      form.addEventListener('submit', async (e)=>{
        e.preventDefault();
        sendBtn.disabled = true;
        sendBtn.textContent = 'Sending...';
        result.style.display = 'none';
        
        await new Promise(r => setTimeout(r, 900));
        result.style.display = 'block';
        result.style.color = 'var(--accent)';
        result.textContent = 'Message sent! I will reply as soon as possible.';
        sendBtn.disabled = false;
        sendBtn.textContent = 'Send message';
        form.reset();
      });
    })();

    /* Small: set current year */
    document.getElementById('year').textContent = new Date().getFullYear();