
async function readChapInfo(url, sShortChTitle)
{  
    let response = await fetch(url);
    let data = await response.text();
 
    const info = JSON.parse(data);
    var chapters = info["chapters"];
    info["chapter"]=chapters[sShortChTitle];

    var get_next = false;
    var index = 1;
    for (const s in chapters) {
        if (get_next)
        {
            info["next"] = s;
            break;
         }
        if (s == sShortChTitle)
        {
            info["chnum"] = index;
            get_next = true;
        }
        else
            info["prev"] = s;
        index++;
    }
    return info;
}

async function addNavButton(nav_div,data) {
    //var anchor = nav_div.querySelector('a.nav.'+data.tag);
    const anchor = document.createElement('a');
    var img = document.createElement('img');
    if (data.image === undefined)
        data.image = data.tag;
    img.src = data.root + "/images/" + data.image + ".png";
    anchor.appendChild(img);
    if (data.link === "#")
    {
    }
    else
    {
        img.setAttribute('hoverscale', 1.1);
        if (data.root === undefined)
            data.root = "../";
        if (data.link === undefined)
            anchor.href = data.root + data.tag + "/index.html";
        else
            anchor.href = data.link;
    } 
    nav_div.appendChild(anchor); 
}

async function addNavButtons(nav_div,nav_buttons) {
    for(nav_button of nav_buttons)
        await addNavButton(nav_div,nav_button);
}

async function addNavButtonRow(nav_div,nav_buttons) {
 
    await addNavButtons(nav_div,nav_buttons);   
}

async function addMainNavButtons(root_path)
{
    let main_row= [
        {'tag':"SPAhrenTech",'root':root_path,'link':root_path+"/index.html"},
        {'tag':"notes",'root':root_path,'link':root_path+"/notes/index.html"},
        {'tag':"software",'root':root_path,'link':root_path+"/software/index.html"},
        {'tag':"more",'root':root_path,'link':root_path+"/more/index.html"},
    ];

    const nav_divs = document.querySelectorAll('div.nav.main');
    for(nav_div of nav_divs)
    {
        await addNavButtonRow(nav_div,main_row);
    }
}

async function addChapLabels(url, sShortChTitle, rootPath="../../..") {
    let info = await readChapInfo(url, sShortChTitle);
    addMainNavButtons(rootPath);

    const has_prev = !info["prev"] || info["prev"] === "";
    const has_next = !info["next"] || info["next"] === "";
    // chapter nav buttons
    let ToC_info={'tag':"ToC",'root':rootPath,'link':"../index.html"};
    let prev_info={
        'tag':"prev",
        'root':rootPath,
        'image':(has_prev?"prev_disabled":"prev"),
        'link':(has_prev?"#":"../"+info["prev"]+"/index.html")};
    let next_info={
        'tag':"next",
        'root':rootPath,
        'image':(has_next?"next_disabled":"next"),
        'link':(has_next?"#":"../"+info["next"]+"/index.html")};
    let chap_row= [ToC_info, prev_info, next_info];

    const nav_divs = document.querySelectorAll('div.nav.chap');
    for(nav_div of nav_divs)
    {
        await addNavButtonRow(nav_div,chap_row);
    }

    // document title   
    document.title = info["chnum"] + '. ' + info["chapter"];

    // header info
    let full_edition_title = info["edition"];
    if (info["series"] != "")
        full_edition_title = info["series"] + ': ' + info["edition"];

    var headings = document.querySelectorAll("div.heading");
    headings.forEach(heading => {
        var left_span = document.createElement('span');
        left_span.style.cssText = "float:left;font-size:medium;text-decoration:underline";
        left_span.innerText = full_edition_title;
        heading.appendChild(left_span);
        /*if(info["copyright"] != "")
        {
            var right_span = document.createElement('span');
            right_span.style.cssText = "float:right;font-size:small;font-style:italic;margin-right:20px";
            right_span.innerText = info["copyright"];
            heading.appendChild(right_span);
        }*/
    });



   // chapter numbers
    var chaps = document.querySelectorAll('li.chap');
    chaps.forEach(chap => {
        chap.setAttribute('chnum', info["chnum"] );
    });

    var chaps = document.querySelectorAll('span.chap');
    chaps.forEach(chap => {
        chap.innerText = info["chapter"];
    });

   // figure numbers
    var fig_counter = 1;
    var figs = document.querySelectorAll('img.fig');
    figs.forEach(fig => {
        var fig_prefix = 'Fig. ' + info["chnum"] +'.' + fig_counter;

        var fig_links = document.querySelectorAll('a.fig.link');
        fig_links.forEach(fig_link => {
            if (fig_link.hash == '#' + fig.id)
                fig_link.innerHTML = fig_prefix
        });

        var fig_captions = document.querySelectorAll('li.fig.caption');
        for(var fig_caption of fig_captions){
            var fig_id_ref = fig_caption.getAttribute('id_ref');
            if (fig_id_ref == fig.id){
                fig_caption.setAttribute('chnum', info["chnum"]);
                fig_caption.value = fig_counter;
                fig_counter++;
                break;
            }
        }
    });
 
   // table numbers
    var table_counter = 1;
    const tables = document.querySelectorAll('table.tbl');
    tables.forEach(table => {
        var table_prefix = 'Table ' + info["chnum"] +'.' + table_counter;

        var links = document.querySelectorAll('a.tbl.link');
        links.forEach(link => {
            if (link.hash == '#' + table.id)
                link.innerHTML = table_prefix;
        });

        var captions = document.querySelectorAll('li.tbl.caption');
        captions.forEach(caption => {
             if (caption.getAttribute('id_ref') == table.id){
                caption.setAttribute('chnum', info["chnum"]);
                caption.value = table_counter;
                }
        });
        table_counter++;
    });

   // section numbers
    var sec_nums = document.querySelectorAll('li.sec');
    sec_nums.forEach(sec_num => {
        sec_num.title = info["chnum"] +'.';
    });

    // problem numbers
    var prob_nums = document.querySelectorAll('li.prob1');
    prob_nums.forEach(prob_num => {
        prob_num.title = info["chnum"] +'.';
    });
}

async function addTOCLabels(url)
{  
    let response = await fetch(url);
    let data = await response.text();
 
    const info = JSON.parse(data);
    var chapters = info["chapters"]

    // document title   
    document.title = "Table of Contents";

    // header info
    let full_edition_title = info["edition"];
    if (info["series"] != "")
        full_edition_title = info["series"] + ': ' + info["edition"];

    var headings = document.querySelectorAll("div.heading");
    headings.forEach(heading => {
        var left_span = document.createElement('span');
        left_span.style.cssText = "float:left;font-size:medium;text-decoration:underline";
        left_span.innerText = full_edition_title;
        heading.appendChild(left_span);
        if(info["copyright"] != "")
        {
            var right_span = document.createElement('span');
            right_span.style.cssText = "float:right;font-size:small;font-style:italic;margin-right:20px";
            right_span.innerText = info["copyright"];
            heading.appendChild(right_span);
        }
    });

    // build ToC
    var olTOCs = document.querySelectorAll("ol.toc");
    olTOCs.forEach(olTOC => {
        for (const sShortChapTitle in chapters)
        {
            var li = document.createElement('li');
            li.innerHTML = chapters[sShortChapTitle].link(sShortChapTitle + "/index.html");
            olTOC.appendChild(li);
        }
    });
}