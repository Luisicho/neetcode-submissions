class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        for(let i = 0 ; i < s.length; i++){
        let indx = t.search(s[i]);
        if(indx !== -1){
            t = t.replace(t[indx], "");
        } else {
            return false;
        }
        }
        return t == ``;
    }
}
