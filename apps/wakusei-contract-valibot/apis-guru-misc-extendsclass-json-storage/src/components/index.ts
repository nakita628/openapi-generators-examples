import * as v from 'valibot'

export const CreateStatusSchema = v.partial(
  v.object({ id: v.string(), status: v.pipe(v.number(), v.integer()), uri: v.string() }),
)

export type CreateStatusSchema = v.InferOutput<typeof CreateStatusSchema>

export const DeleteStatusSchema = v.partial(v.object({ status: v.pipe(v.number(), v.integer()) }))

export type DeleteStatusSchema = v.InferOutput<typeof DeleteStatusSchema>

export const ErrorSchema = v.partial(
  v.object({ message: v.string(), status: v.pipe(v.number(), v.integer()) }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const UpdateStatusSchema = v.partial(
  v.object({ data: v.object({}), status: v.pipe(v.number(), v.integer()) }),
)

export type UpdateStatusSchema = v.InferOutput<typeof UpdateStatusSchema>
