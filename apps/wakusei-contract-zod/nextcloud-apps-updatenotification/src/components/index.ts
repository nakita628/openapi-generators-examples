import * as z from 'zod'

export const AppSchema = z.object({ appId: z.string(), appName: z.string() })

export type AppSchema = z.infer<typeof AppSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMetaSchema = z.infer<typeof OCSMetaSchema>
