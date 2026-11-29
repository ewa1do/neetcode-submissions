/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode {

        let i = list1;
        let j = list2;

        let dummy = {
            val: 0,
            next: null,
        }

        let tail = dummy;

        while (i !== null && j !== null) {

           if (i.val <= j.val) {
                tail.next = i;
                i = i.next;
            } else {
                tail.next = j
                j = j.next;
            }

            tail = tail.next;
        }

        tail.next = i !== null ? i : j;

        return dummy.next;

    }
}
