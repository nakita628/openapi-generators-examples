import * as v from 'valibot'

export const DisableUserSchema = v.strictObject({
  username: v.pipe(v.string(), v.minCodePoints(1)),
})

export type DisableUserSchema = v.InferOutput<typeof DisableUserSchema>

export const EnableUserSchema = v.strictObject({ username: v.pipe(v.string(), v.minCodePoints(1)) })

export type EnableUserSchema = v.InferOutput<typeof EnableUserSchema>

export const RegisterSchema = v.strictObject({
  await: v.optional(v.boolean()),
  password: v.pipe(v.string(), v.minCodePoints(1)),
  username: v.pipe(v.string(), v.minCodePoints(1)),
})

export type RegisterSchema = v.InferOutput<typeof RegisterSchema>

export const UserLoginSchema = v.strictObject({
  password: v.pipe(v.string(), v.minCodePoints(1)),
  username: v.pipe(v.string(), v.minCodePoints(1)),
})

export type UserLoginSchema = v.InferOutput<typeof UserLoginSchema>
