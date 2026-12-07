function addStructTable(sTableID,data)
{  
    var structTable = document.getElementById(sTableID);

    const direct = data["direct"];
    const recip = data["reciprocal"];
    const atomSets = data["atoms"]; 

    //
    var row = structTable.insertRow(-1);
    row.setAttribute("class","tblmid");
    var cell = row.insertCell();cell.innerHTML="Lattice Vectors";
    cell.setAttribute("colspan","12");cell.style.textAlign="left";

    var elems =[];

    //
    if(direct.length == 3) {
        row = structTable.insertRow(-1);
        cell = row.insertCell();cell.innerHTML="direct";
        cell.setAttribute("colspan","3");cell.style.textAlign="left";
        for (var i = 0; i < 3; i++) {
            cell = row.insertCell();cell.innerHTML=direct[i];
            cell.setAttribute("colspan","3");cell.style.textAlign="left";
        }
    }

    //
    if(recip.length == 3) {
        row = structTable.insertRow(-1);
        cell = row.insertCell();cell.innerHTML="reciprocal";
        cell.setAttribute("colspan","3");cell.style="text-align: left;"
        for (var i = 0; i < 3; i++) {
            cell = row.insertCell();cell.innerHTML=recip[i];
            cell.setAttribute("colspan","3");cell.style.textAlign="left";
        }
    }
 
    //
    row = structTable.insertRow(-1);row.setAttribute("class","tblmid");
    cell = row.insertCell();cell.innerHTML="Atoms";
    cell.setAttribute("colspan","12");cell.style.textAlign="left";

    //
    for (var atomSet of atomSets) {
        var nAtoms = atomSet.length;
        row = structTable.insertRow(-1);
        if(nAtoms == 1) {
            const atom = atomSet[0];
            const sLabel = atom[0];
            var sVector = atom[1];//.replaceAll('\\\\','\\');
            var sCoord = atom[2];//.replaceAll('\\\\','\\');

            var labelCell = row.insertCell(-1);labelCell.innerHTML=sLabel;
            var vectorCell = row.insertCell(-1);vectorCell.innerHTML=sVector;
            var coordCell = row.insertCell(-1);coordCell.innerHTML=sCoord;

            labelCell.setAttribute("colspan","2");labelCell.style.textAlign="left";
            vectorCell.setAttribute("colspan","5");vectorCell.style.textAlign="left";
            coordCell.setAttribute("colspan","5");coordCell.style.textAlign="left";

        } else if (nAtoms == 2) {
            {
                const atom = atomSet[0];
                const sLabel = atom[0];
                var sVector = atom[1];//.replaceAll('\\\\','\\');
                var sCoord = atom[2];//.replaceAll('\\\\','\\');

                var labelCell = row.insertCell();labelCell.innerHTML=sLabel;
                var vectorCell = row.insertCell();vectorCell.innerHTML=sVector;
                var coordCell = row.insertCell();coordCell.innerHTML=sCoord;

                labelCell.setAttribute("colspan","2");labelCell.style.padding="3px";labelCell.style.textAlign="left";
                vectorCell.setAttribute("colspan","2");vectorCell.style.padding="3px";vectorCell.style.textAlign="left";
                coordCell.setAttribute("colspan","2");coordCell.style.padding="3px";coordCell.style.textAlign="left";coordCell.style.borderRight="1px solid black";              

                //update(vectorCell);
                //update(coordCell);
            }
            {
                const atom = atomSet[1];
                const sLabel = atom[0];
                var sVector = atom[1];//.replaceAll('\\\\','\\');
                var sCoord = atom[2];//.replaceAll('\\\\','\\');

                var labelCell = row.insertCell();labelCell.innerHTML=sLabel;
                var vectorCell = row.insertCell();vectorCell.innerHTML=sVector;
                var coordCell = row.insertCell();coordCell.innerHTML=sCoord;

                labelCell.setAttribute("colspan","2");labelCell.style.padding="3px";labelCell.style.textAlign="left";
                vectorCell.setAttribute("colspan","2");vectorCell.style.padding="3px";vectorCell.style.textAlign="left";
                coordCell.setAttribute("colspan","2");coordCell.style.padding="3px";coordCell.style.textAlign="left";

                //update([vectorCell]);
                //update([coordCell]);
             }
        }

    }
    //typeset(() => {
    //});
}

async function readTableData(jsonURL) {
    let response = await fetch(jsonURL);
    var sData = await response.text();
 
    const data = JSON.parse(sData);
    return data;
}

async function addStructTables(url)
{  
    try {
        let response = await fetch(url);
        let txtData = await response.text();
    
        const data = JSON.parse(txtData);
        var tableNames = data["names"];

        for (var tableName of tableNames) {
            await readTableData("tables/" + tableName + ".json").then(
            function(tableData) {
                switch(tableData["type"]) {
                    case "structure":
                    addStructTable(tableName,tableData); 
                    break;
                }
            });
        }

        return true;
    } catch(error) {
        return false;
    }
}

