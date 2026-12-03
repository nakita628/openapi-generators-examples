import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const inventoriesRouter = t.router({
  getInventoriesInfo: t.procedure
    .output(
      z.object({
        action: z.literal('queueInformation').meta({ description: 'The id of the action' }),
        data: z
          .object({
            queueMaxSize: z.int().meta({ examples: [50] }),
            queueSaturated: z
              .boolean()
              .meta({ description: 'Is the inventory queue full', examples: [false] }),
          })
          .meta({ description: 'Information about the service' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesUpload: t.procedure
    .output(
      z.object({
        action: z.literal('uploadInventory').meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({
            examples: [
              "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
            ],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesWatcherRestart: t.procedure
    .output(
      z.object({
        action: z.literal('fileWatcherRestart').meta({ description: 'The id of the action' }),
        data: z.string().meta({ examples: ['Incoming inventory watcher restarted'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesWatcherStart: t.procedure
    .output(
      z.object({
        action: z.literal('fileWatcherStart').meta({ description: 'The id of the action' }),
        data: z.string().meta({ examples: ['Incoming inventory watcher started'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesWatcherStop: t.procedure
    .output(
      z.object({
        action: z.literal('fileWatcherStop').meta({ description: 'The id of the action' }),
        data: z.string().meta({ examples: ['Incoming inventory watcher stopped'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
