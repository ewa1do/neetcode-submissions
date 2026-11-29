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
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode {

        if (!head) {
            return head;
        }
 
        let first = head;
        let second = head.next;


        while (second) {
            const temp = second.next;

            second.next = first;

            first = second;
            second = temp;
        }

        head.next = null;
        head = first;

        return head;

    }
}
