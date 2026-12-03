import * as z from 'zod'

export const DisableUserSchema = z.strictObject({ username: z.string().min(1) })

export type DisableUserSchema = z.infer<typeof DisableUserSchema>

export const EnableUserSchema = z.strictObject({ username: z.string().min(1) })

export type EnableUserSchema = z.infer<typeof EnableUserSchema>

export const RegisterSchema = z.strictObject({
  await: z.boolean().exactOptional(),
  password: z.string().min(1),
  username: z.string().min(1),
})

export type RegisterSchema = z.infer<typeof RegisterSchema>

export const UserLoginSchema = z.strictObject({
  password: z.string().min(1),
  username: z.string().min(1),
})

export type UserLoginSchema = z.infer<typeof UserLoginSchema>
