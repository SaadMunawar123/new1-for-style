
function anerror(message , toConsole) {

    console.log("==> from here");

    if ( toConsole !== undefined ) {

        if ( typeof toConsole === 'object' && typeof toConsole[0] === 'object') {

            for ( let i = 0 ; i < toConsole.length ; i++ ) {

                console.log("in this ==>" ,toConsole[i]);
            }
        } else {

            console.log("in this ==>" , toConsole);
        }
    }

    console.error("ERROR : " + message + " in the above");
}

function sameType(array , s) {

    if (array === undefined) {

        return true;
    }

    if (array.length === 0) {

        return true;
    }
    
    let ft = typeof array[0];

    if ( ft !== 'string' && ft !== 'object' && s === undefined ) {

        console.log(array);

        anerror("The first member is not string or object");

        return false;
    }

    if ( s !== undefined ) {

        ft = typeof array[s];
    }

    let l = array.length;

        for ( let i = s ; i < l ; i++ ) {

            if ( ft !== typeof array[i] ) {

                console.log(array);

                anerror("The typeof all must be " + ft + " not " + typeof array[i]);

                return false;
        }
    }

    return true;
}

function create(id , append) {

    if ( sameType(id) === false ) {

        return false;
    }

    if ( sameType(append) === false ) {

        return false;
    }

    if ( typeof id === 'string' ) {

        id = [id];
    }

    if ( typeof append === 'string' ) {

        append = [append];
    }

    for ( let i = 0 ; i < append.length ; i++ ) {

        const toAppend = document.getElementById(append[i])

        for ( let j = 0 ; j < id.length ; j++ ) {

            const toCreate = document.createElement('div');
            toCreate.id = id[j];

            toAppend.appendChild(toCreate);
        }
    }
}

function style_string(theChilds , array) {

    function style(theId , type , script){
    
        let element = document.getElementById(theId);

        if(type === 'w'){
            element.style.width = script;
        }else if(type === 'h'){
            element.style.height = script;
        }else if(type === 'd'){
            element.style.display = script;
        }else if(type === 'j'){
            element.style.justifyContent = script;
        }else if(type === 'a'){
            element.style.alignItems = script;
        }else if(type === 'tc'){
            element.style.color = script;
        }else if(type === 'cu'){
            element.style.cursor = script;
        }else if(type === 'ba'){
            element.style.backgroundColor = script;
        }else if(type === 'bo'){
            element.style.border = script;
        }else if(type === 'bc'){
            element.style.borderColor = script;
        }else if(type === 'bL'){
            element.style.borderLeft = script;
        }else if(type === 'bR'){
            element.style.borderRight = script;
        }else if(type === 'bT'){
            element.style.borderTop = script;
        }else if(type === 'bB'){
            element.style.borderBottom = script;
        }else if(type === 'br'){
            element.style.borderRadius = script;
        }else if(type === 'tC'){
            element.textContent = script;
        }else if(type === 'tS'){
            element.style.fontSize = script;
        }else if(type === 'tW'){
            element.style.fontWeight = script;
        }else if(type === '/c'){
            element.style.display = 'flex';
            element.style.justifyContent = 'center';
            element.style.alignItems = 'center';
        }else if(type === 'fd'){
            element.style.flexDirection = script;
        }else if(type === 'tlr'){
            element.style.borderTopLeftRadius = script;
        }else if(type === 'trr'){
            element.style.borderTopRightRadius = script;
        }else if(type === 'blr'){
            element.style.borderBottomLeftRadius = script;
        }else if(type === 'brr'){
            element.style.borderBottomRightRadius = script;
        }
    }

    function according_to_purpose(purpose , type , script) {

        if ( purpose === '*' ) {

            purpose = theChilds;
        } 
        // else if ( purpose === 'seq' ) {

        //     purpose = theChilds;

        //     for ( let i = 0 ; i < theChilds.length ; i++ ) {

        //         let i_of_theChilds = theChilds.indexOf(theChilds[i]);

        //         console.log(i_of_theChilds);
        //     }

        //     return true;
        // }

        if ( typeof purpose === 'string' || typeof purpose === 'number' ) {

            purpose = [purpose];
        }

        if ( typeof purpose === 'object' ) {

            if ( typeof purpose[0] === 'number' ) {

                for ( let i = 0 ; i < purpose.length ; i++ ) {

                    let p_purpose = purpose[i];

                    if ( p_purpose > theChilds.length - 1 ) {

                        anerror("The id of index " + p_purpose + " is not present" , [purpose , theChilds]);

                        return false;
                    }

                    style(theChilds[p_purpose] , type , script);
                }
            } else if ( typeof purpose[0] === 'string' ) {

                for ( let i = 0 ; i < purpose.length ; i++ ) {

                    style(purpose[i] , type , script);
                }
            }

            return true;
        }
    }

    if ( array === undefined ) {

        return false;
    }

    let allStyles = ['w','h','d','j','a','tc','cu','ba','bo','bc','bL','bL','bR','bT','bB','br','tC','tS','tW','/c','fd','tlr','trr','blr','brr','box'];
    
    // stlyles are object
    if ( ( typeof array[0] === 'object' || array.length === 1 ) && typeof array[1] === 'object' ) {

        for ( let i = 0 ; i < array.length ; i++ ) {

            let p_array = array[i];

            let stop = to_do_again(p_array);

            if ( stop === false ) {

                return false;
            }
        }

    } else {

        let stop = to_do_again(array);

        if ( stop === false ) {

            return false;
        }
    }

    // to get pupose , type , script for fun according_to_purpose

    function to_do_again(array) {

        for ( let i = 1 ; i < array.length ; i++ ) {

            let p_array = array[i];

            for ( let j = allStyles.length - 1 ; j > -1 ; j-- ) {

                let p_allStyles = allStyles[j];

                if( p_array.startsWith(p_allStyles) === true ) {

                    if (p_array[p_allStyles.length] !== ':' && p_array !== '/c') {

                        anerror("there must be ':' after " + p_allStyles + " in " + p_array + " at index " + i , [array , array[i]] );

                        return false;
                    }

                    let val = Array.from(p_array).splice(p_allStyles.length + 1 , p_array.length - 1).join('');

                    // to stop if type of all in array[0] which is purpose are not same
                    if ( sameType(array[0] , 0) === false ) {

                        return false;
                    }

                    let stop = according_to_purpose(array[0] , p_allStyles , val);

                    // to stop if there is an error in according_to_purpose
                    if ( stop === false ) {

                        return false;
                    }

                    break;
                }
            }
        }

        // end of to_do_again()
    }
    

    // end of style_string()
}

function easyStyle(id , styleArray) {

    function ifSring(array) {

        if ( array === undefined ) {

            anerror("You called ifString() without passing any parameter");

            return false;
        }

        function contains_Correctly(string , second) {

            if ( string[1] === '/' ) {
    
                anerror("There must not be another '/' after '/'" , string);
    
                return false;
            }
            
            if ( string[string.length - 1] === ' ' ) {

                anerror("There must be no space at the end" , string);

                return false;
            }
    
            let numOfSecond  = 1;
    
            for ( let i = 3 ; i < string.length ; i++ ) {
    
                if ( string[i] === second ) {
    
                    numOfSecond += 1;
    
                    if ( string[i - 1] !== ' ') {
    
                        anerror("There is no gab ' ' before '/'" , string);
    
                        return false;
                    }
    
                    if ( string[i + 1] === ' ' ) {
    
                        anerror("There is a gab after '/'" , string);
    
                        return false;
                    }
    
                    if ( i + 1 === string.length ) {
    
                        anerror("There is nothing after '/'" , string);
    
                        return false;
                    }
                }
    
                if ( numOfSecond > 2 ) {
    
                    anerror("There are more than two '/'" , string);
    
                    return false;
                }
            }
    
            if ( numOfSecond < 2 ) {
    
                anerror("There is only one '/'" , string);
    
                return false;
            }
    
            return true;
        }

        function for_make(string) {

            let s = Array.from(string);
            let all_parent = [];
            let parent = '';
            let l = string.length;

            // for parent in which we will append
            for ( let i = 3 ; i < l ; i++ ) {

                if ( string[i] === '/' ) {

                    parent = s.splice(i + 1 , l -  1).join('');

                    // to use l as the ending for the childs because after i there will be parents

                    l = i;

                    let present = [];

                    // to put all parents one by one in all_parent
                    for ( let j = 0 ; j < parent.length + 1 ; j++ ) {

                        if ( parent[j] === ' ' || j + 1 === parent.length + 1 ) {

                            all_parent.push(present.join(''));

                            present = [];

                            continue;
                        }

                        present.push(parent[j]);
                    }

                    break;
                }
            }

            let all_childs = [];
            let single = [];

            // for childs that will be appended
            for ( let i = 1 ; i < l ; i++ ) {

                if ( string[i] === ' ') {

                    all_childs.push(single.join(''));

                    childs.push(single.join(''));

                    single = [];

                    continue;
                }

                single.push(string[i]);
            }

            // to append childs in parents
            create(all_childs , all_parent);

            // end of for_make
        }

        // for all control
        for ( let i = 0 ; i < array.length ; i++ ) {

            let present = array[i];

            if ( present.startsWith("/" , 0) === true ) {

                if ( contains_Correctly(present , '/') === true ) {

                    for_make(present);
                } else {

                    break;
                }
            }
        }

        // end of if_String()
    }

    if ( sameType(id) === false ) {

        return;
    }

    if ( sameType(styleArray , 1) === false ) {

        return;
    }

    let childs = []; // for all child id's at one place

    //for id array or string
    if ( typeof id === 'string' ) {

        id = [id];

        ifSring(id);
    } else {

        if ( typeof id[0] === 'string' ) {

            ifSring(id);
        }
    }

    //for styleArray
    style_string(childs , styleArray);
    //end of easyStyle
}

create(['all' , 'title' , 'another'] , ['main'])

// easyStyle(['/title another /all'],[['main','w:100vw','h:100vh','/c'],['*','w:50vw','h:50vw','ba:red'],['another' , 'ba:blue']]
// )

style_string(['all' , 'title' , 'another' , 'main'] , ['*' , '/c']);