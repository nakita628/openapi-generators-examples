import * as z from 'zod'

export const ExudeBeanSchema = z.object({
  data: z.string().exactOptional(),
  links: z.array(z.string()).exactOptional(),
})

export type ExudeBeanSchema = z.infer<typeof ExudeBeanSchema>

export const ExudeResponseBeanSchema = z.object({ data: z.string().exactOptional() })

export type ExudeResponseBeanSchema = z.infer<typeof ExudeResponseBeanSchema>
