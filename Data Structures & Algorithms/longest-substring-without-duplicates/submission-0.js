class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        const set = new Set()
        let left = 0
        let maxLength = 0

        for (let right = 0; right< s.length; right++){
            while(set.has(s[right])){
                set.delete(s[left])
                left++
            }
            set.add(s[right])
            const windowLength = right-left+1
            maxLength = Math.max(maxLength , windowLength)
        }
        return maxLength
    }
}
