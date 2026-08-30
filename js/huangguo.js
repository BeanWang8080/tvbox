var rule = {
    title: '黄果短剧',
    host: 'https://huangguoai.com',
    homeUrl: '/',
    url: '/fyclass/fypage/',
    searchUrl: '/search/video/**/',
    searchable: 2,
    quickSearch: 1,
    filterable: 0,
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://huangguoai.com/'
    },
    class_name: '首页&AI成人短剧&AI成人漫剧&AI换脸&AI魔改&排行榜',
    class_url: 'home&ai-duanju&ai-manju&ai-huanlian&ai-mogai&ranks/hot',
    play_parse: true,
    double: false,

    推荐: `js:
        function fix(u){
            if(!u) return '';
            if(u.indexOf('//')===0) return 'https:'+u;
            if(u.indexOf('/')===0) return HOST+u;
            return u;
        }
        function clean(s){return String(s||'').replace(/<[^>]*>/g,'').trim();}
        function img(u){
            u=fix(u||'');
            return u.indexOf('?')>-1?u.replace(/\\?.*/,''):u;
        }
        function parseCards(h){
            var out=[], seen={};
            var re=/<div\\s+class="[^"]*\\bhg-drama-card\\b[^"]*"[^>]*>/g,m,starts=[];
            while((m=re.exec(h))!==null) starts.push(m.index+m[0].length);
            for(var i=0;i<starts.length;i++){
                var b=h.slice(starts[i],i+1<starts.length?starts[i+1]:h.length);
                var a=b.match(/href="[^"]*\\/detail\\/(\\d+)\\/[^"]*"/);
                if(!a||seen[a[1]]) continue;
                seen[a[1]]=1;
                var t=b.match(/hg-drama-card__title[^>]*>([\\s\\S]*?)<\\/a>/);
                if(!t) t=b.match(/<a[^>]+href="[^"]*\\/detail\\/\\d+\\/"[^>]*>([\\s\\S]*?)<\\/a>/);
                var title=t?clean(t[1]):'';
                if(!title) continue;
                var im=b.match(/data-src="([^"]+)"/)||b.match(/src="([^"]+)"/);
                var ep=b.match(/hg-drama-card__episode[^>]*>([\\s\\S]*?)<\\/span>/);
                var sc=b.match(/hg-drama-card__score[^>]*>([\\s\\S]*?)<\\/span>/);
                var desc='';
                if(ep) desc=clean(ep[1]);
                if(sc) desc+=(desc?' · ':'')+clean(sc[1]);
                out.push({title:title,img:img(im?im[1]:''),desc:desc,url:HOST+'/detail/'+a[1]+'/'});
            }
            return out;
        }
        var h=request(HOST+'/',{headers:rule.headers});
        setResult(parseCards(h));
    `,

    一级: `js:
        function fix(u){
            if(!u) return '';
            if(u.indexOf('//')===0) return 'https:'+u;
            if(u.indexOf('/')===0) return HOST+u;
            return u;
        }
        function clean(s){return String(s||'').replace(/<[^>]*>/g,'').trim();}
        function img(u){
            u=fix(u||'');
            return u.indexOf('?')>-1?u.replace(/\\?.*/,''):u;
        }
        function parseCards(h){
            var out=[], seen={};
            var re=/<div\\s+class="[^"]*\\bhg-drama-card\\b[^"]*"[^>]*>/g,m,starts=[];
            while((m=re.exec(h))!==null) starts.push(m.index+m[0].length);
            for(var i=0;i<starts.length;i++){
                var b=h.slice(starts[i],i+1<starts.length?starts[i+1]:h.length);
                var a=b.match(/href="[^"]*\\/detail\\/(\\d+)\\/[^"]*"/);
                if(!a||seen[a[1]]) continue;
                seen[a[1]]=1;
                var t=b.match(/hg-drama-card__title[^>]*>([\\s\\S]*?)<\\/a>/);
                if(!t) t=b.match(/<a[^>]+href="[^"]*\\/detail\\/\\d+\\/"[^>]*>([\\s\\S]*?)<\\/a>/);
                var title=t?clean(t[1]):'';
                if(!title) continue;
                var im=b.match(/data-src="([^"]+)"/)||b.match(/src="([^"]+)"/);
                var ep=b.match(/hg-drama-card__episode[^>]*>([\\s\\S]*?)<\\/span>/);
                var sc=b.match(/hg-drama-card__score[^>]*>([\\s\\S]*?)<\\/span>/);
                var desc='';
                if(ep) desc=clean(ep[1]);
                if(sc) desc+=(desc?' · ':'')+clean(sc[1]);
                out.push({title:title,img:img(im?im[1]:''),desc:desc,url:HOST+'/detail/'+a[1]+'/'});
            }
            return out;
        }
        function parseRanks(h){
            var out=[],seen={};
            var re=/<div\\s+class="[^"]*\\bhg-rank-item\\b[^"]*"[^>]*>/g,m,starts=[];
            while((m=re.exec(h))!==null) starts.push(m.index+m[0].length);
            for(var i=0;i<starts.length;i++){
                var b=h.slice(starts[i],i+1<starts.length?starts[i+1]:h.length);
                var a=b.match(/href="[^"]*\\/detail\\/(\\d+)\\/[^"]*"/);
                if(!a||seen[a[1]]) continue;
                seen[a[1]]=1;
                var t=b.match(/hg-rank-item__title[^>]*>([\\s\\S]*?)<\\/h2>/);
                if(!t) t=b.match(/<a[^>]+href="[^"]*\\/detail\\/\\d+\\/"[^>]*>([\\s\\S]*?)<\\/a>/);
                var title=t?clean(t[1]):'';
                if(!title) continue;
                var im=b.match(/data-src="([^"]+)"/)||b.match(/src="([^"]+)"/);
                var tags=b.match(/hg-rank-item__tags[^>]*>([\\s\\S]*?)<\\/div>/);
                out.push({title:title,img:img(im?im[1]:''),desc:tags?clean(tags[1]):'',url:HOST+'/detail/'+a[1]+'/'});
            }
            return out;
        }
        var cate=String(MY_CATE||'home');
        var pg=parseInt(MY_PAGE||1);
        var u;
        if(cate==='home') u=HOST+'/';
        else u=HOST+'/'+cate+'/'+(pg>1?pg+'/':'');
        var h=request(u,{headers:rule.headers});
        setResult(cate.indexOf('rank')>-1?parseRanks(h):parseCards(h));
    `,

    搜索: `js:
        function fix(u){
            if(!u) return '';
            if(u.indexOf('//')===0) return 'https:'+u;
            if(u.indexOf('/')===0) return HOST+u;
            return u;
        }
        function clean(s){return String(s||'').replace(/<[^>]*>/g,'').trim();}
        function img(u){
            u=fix(u||'');
            return u.indexOf('?')>-1?u.replace(/\\?.*/,''):u;
        }
        var h=request(input,{headers:rule.headers});
        var out=[],seen={},re=/<div\\s+class="[^"]*\\bhg-drama-card\\b[^"]*"[^>]*>/g,m,starts=[];
        while((m=re.exec(h))!==null) starts.push(m.index+m[0].length);
        for(var i=0;i<starts.length;i++){
            var b=h.slice(starts[i],i+1<starts.length?starts[i+1]:h.length);
            var a=b.match(/href="[^"]*\\/detail\\/(\\d+)\\/[^"]*"/);
            if(!a||seen[a[1]]) continue;
            seen[a[1]]=1;
            var t=b.match(/hg-drama-card__title[^>]*>([\\s\\S]*?)<\\/a>/);
            if(!t) t=b.match(/<a[^>]+href="[^"]*\\/detail\\/\\d+\\/"[^>]*>([\\s\\S]*?)<\\/a>/);
            var title=t?clean(t[1]):'';
            if(!title) continue;
            var im=b.match(/data-src="([^"]+)"/)||b.match(/src="([^"]+)"/);
            var ep=b.match(/hg-drama-card__episode[^>]*>([\\s\\S]*?)<\\/span>/);
            out.push({title:title,img:img(im?im[1]:''),desc:ep?clean(ep[1]):'',url:HOST+'/detail/'+a[1]+'/'});
        }
        setResult(out);
    `,

    二级: `js:
        function fix(u){
            if(!u) return '';
            if(u.indexOf('//')===0) return 'https:'+u;
            if(u.indexOf('/')===0) return HOST+u;
            return u;
        }
        function clean(s){return String(s||'').replace(/<[^>]*>/g,'').trim();}
        var h=request(input,{headers:rule.headers});
        var title='';
        var tm=h.match(/<h1[^>]*>([\\s\\S]*?)<\\/h1>/);
        if(tm) title=clean(tm[1]);
        if(!title){
            tm=h.match(/<title[^>]*>([\\s\\S]*?)<\\/title>/);
            if(tm) title=clean(tm[1]).replace(/\\s*[-|_].*$/,'');
        }
        var pic='';
        var pm=h.match(/(?:data-src|src)="([^"]+)"/);
        if(pm) pic=fix(pm[1]).replace(/\\?.*/,'');
        var content='';
        var cm=h.match(/hg-web-detail__desc[^>]*>([\\s\\S]*?)<\\/div>/);
        if(cm) content=clean(cm[1]);

        var eps=[], grid=h.match(/<div\\s+class="[^"]*\\bhg-web-detail__ep-grid\\b[^"]*"[^>]*>([\\s\\S]*?)<\\/div>/);
        if(grid){
            var are=/<a\\b[^>]*>[\\s\\S]*?<\\/a>/g,am;
            while((am=are.exec(grid[1]))!==null){
                var tag=am[0];
                var href=tag.match(/href="([^"]+)"/);
                if(!href) continue;
                var eid=tag.match(/data-ep-id="([^"]*)"/);
                var ep=eid&&eid[1]?eid[1]:'';
                var name=ep?'第'+ep+'集':clean(tag);
                eps.push(name+'$'+fix(href[1]));
            }
        }
        if(!eps.length){
            var p=h.match(/<a\\b[^>]*class="[^"]*\\bhg-web-detail__play\\b[^"]*"[^>]*href="([^"]+)"/);
            if(p) eps.push('第1集$'+fix(p[1]));
        }

        VOD={
            vod_id: input,
            vod_name: title || '黄果短剧',
            vod_pic: pic,
            vod_content: content,
            vod_play_from: '黄果短剧',
            vod_play_url: eps.join('#')
        };
    `,

    lazy: `js:
        var h=request(input,{headers:rule.headers});
        var play='';
        var m=h.match(/id="videoInitialData"[^>]*>([\\s\\S]*?)<\\/script>/);
        if(m){
            try{
                var d=JSON.parse(m[1]);
                var ep='1';
                var em=input.match(/[?&](?:ep|episode)=(\\d+)/);
                if(em) ep=em[1];
                if(d.epPlaySrcs){
                    play=d.epPlaySrcs[ep]||d.epPlaySrcs[String(ep)]||'';
                    if(!play){
                        for(var k in d.epPlaySrcs){play=d.epPlaySrcs[k];break;}
                    }
                }
                if(!play) play=d.videoSrc||'';
            }catch(e){}
        }
        if(play){
            play=String(play).replace(/\\\\u0026/g,'&');
            if(play.indexOf('http')!==0){
                var mm=play.match(/https?:\\/\\/[^\\s"'<>]+/);
                play=mm?mm[0]:'';
            }
        }
        input={
            parse:0,
            jx:0,
            url:play||input,
            header:rule.headers
        };
    `
};
