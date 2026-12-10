
export function makeCRT(kernel: amtKernel, ctx: amtContext) {
    var memory = new Uint8Array(4096);
    return {
        printf: function(str: string) {
            return;
        }
    }
}