document.querySelectorAll('.nav-parent').forEach(function(btn){
	btn.addEventListener('click',function(){
		var id = btn.getAttribute('data-target');
		var list = document.getElementById(id);
		if(!list) return;
		list.style.display = list.style.display === 'none' ? '' : 'none';
	});
});