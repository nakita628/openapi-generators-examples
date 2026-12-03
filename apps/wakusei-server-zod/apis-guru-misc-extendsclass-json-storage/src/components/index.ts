import * as z from 'zod'

export const CreateStatusSchema = z.object({
  id: z.string().exactOptional(),
  status: z.int().exactOptional(),
  uri: z.string().exactOptional(),
})

export type CreateStatusSchema = z.infer<typeof CreateStatusSchema>

export const DeleteStatusSchema = z.object({ status: z.int().exactOptional() })

export type DeleteStatusSchema = z.infer<typeof DeleteStatusSchema>

export const ErrorSchema = z.object({
  message: z.string().exactOptional(),
  status: z.int().exactOptional(),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const UpdateStatusSchema = z.object({
  data: z.object({}).exactOptional(),
  status: z.int().exactOptional(),
})

export type UpdateStatusSchema = z.infer<typeof UpdateStatusSchema>
