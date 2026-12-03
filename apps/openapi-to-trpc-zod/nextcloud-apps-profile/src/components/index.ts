import * as z from 'zod'

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMetaSchema = z.infer<typeof OCSMetaSchema>

export const SharedResourceSchema = z.object({
  label: z.string(),
  text: z.string(),
  href: z.string(),
  img: z.string(),
  themedIcon: z.boolean().exactOptional(),
})

export type SharedResourceSchema = z.infer<typeof SharedResourceSchema>
