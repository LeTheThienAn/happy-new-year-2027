const subjects=[['magyar','awp'],['killjoy','tft'],[],['kane','mu'],['raze','uef','yoru'],['mordex','tetrio'],[]]
function photos(i){
return '<div class="pins pins'+i+'">'+(i===2?'<em>❀</em>':subjects[i].map(name=>'<img class="'+name+'" alt="" src="'+name+'.webp">').join(''))+'</div>'
}
