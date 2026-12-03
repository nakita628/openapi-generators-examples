import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const inventoriesRouter = t.router({
  getInventoriesInfo: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('queueInformation'), v.description('The id of the action')),
        data: v.pipe(
          v.object({
            queueMaxSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [50] })),
            queueSaturated: v.pipe(
              v.boolean(),
              v.description('Is the inventory queue full'),
              v.metadata({ examples: [false] }),
            ),
          }),
          v.description('Information about the service'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesUpload: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('uploadInventory'), v.description('The id of the action')),
        data: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
            ],
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesWatcherRestart: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('fileWatcherRestart'), v.description('The id of the action')),
        data: v.pipe(
          v.string(),
          v.metadata({ examples: ['Incoming inventory watcher restarted'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesWatcherStart: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('fileWatcherStart'), v.description('The id of the action')),
        data: v.pipe(v.string(), v.metadata({ examples: ['Incoming inventory watcher started'] })),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesWatcherStop: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('fileWatcherStop'), v.description('The id of the action')),
        data: v.pipe(v.string(), v.metadata({ examples: ['Incoming inventory watcher stopped'] })),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
