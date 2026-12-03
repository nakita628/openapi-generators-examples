import * as z from 'zod'

export const CreateUserResponseSchema = z
  .object({
    email: z
      .string()
      .meta({ description: "The user's email address", examples: ['user@example.com'] })
      .exactOptional(),
    guid: z
      .string()
      .meta({
        description: "The user's password reset code",
        examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
      })
      .exactOptional(),
  })
  .meta({ description: "The object that's returned when a user record is created." })

export type CreateUserResponseSchema = z.infer<typeof CreateUserResponseSchema>

export const InvalidTokenSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['Login Failed'] })
      .exactOptional(),
  })
  .meta({ description: 'Invalid token' })

export type InvalidTokenSchema = z.infer<typeof InvalidTokenSchema>

export const KeyFailureSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['Key Failures'] })
      .exactOptional(),
  })
  .meta({ description: 'Key Failure' })

export type KeyFailureSchema = z.infer<typeof KeyFailureSchema>

export const LoginResponseSchema = z
  .object({
    admin: z
      .boolean()
      .meta({ description: 'True if this user is an admin. False otherwise', examples: [false] })
      .exactOptional(),
    login_id: z
      .int()
      .meta({ description: 'The login id for this user', examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "This user's name", examples: ['Firstname Lastname'] })
      .exactOptional(),
    read_only: z
      .boolean()
      .meta({
        description: 'True if this user has permissions to write to the database. False otherwise',
        examples: [false],
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description: 'The API key that will be used to authenticate the user.',
        examples: ['dc19b0b2-c0e3-821b-821a-d49e8c428479'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload of successful login' })

export type LoginResponseSchema = z.infer<typeof LoginResponseSchema>

export const RequestPasswordResetResponseSchema = z
  .object({
    email: z
      .string()
      .meta({ description: "The user's email address", examples: ['user@example.com'] })
      .exactOptional(),
    guid: z
      .string()
      .meta({
        description: 'The password reset code',
        examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
      })
      .exactOptional(),
  })
  .meta({ description: 'This object contains the password reset code for the user' })

export type RequestPasswordResetResponseSchema = z.infer<typeof RequestPasswordResetResponseSchema>

export const SigninSchema = z
  .object({
    dt: z
      .number()
      .meta({
        description: 'The original scan time in number of seconds since 1/1/1970 (GMT)',
        examples: [1593409124.23],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: "The person's email", examples: ['jqp@example.com'] })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The record id', examples: [125] })
      .exactOptional(),
    name: z.string().meta({ description: "The person's name", examples: ['John Q. Public'] }),
    phone: z
      .string()
      .meta({ description: "The person's phone number", examples: ['(111)222-3333'] }),
  })
  .meta({ description: 'Payload of signin object' })

export type SigninSchema = z.infer<typeof SigninSchema>

export const SigninResponseSchema = z
  .object({
    result: z
      .int()
      .min(1)
      .max(1)
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'Response when you successfully create a signin record' })

export type SigninResponseSchema = z.infer<typeof SigninResponseSchema>

export const UserRecordSchema = z
  .object({
    admin: z
      .boolean()
      .meta({
        description:
          'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
        examples: [true],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: "The user's email address", examples: ['user@example.com'] })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: "The id of the user's record", examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "The user's name", examples: ['John Doe'] })
      .exactOptional(),
    read_only: z
      .boolean()
      .meta({
        description: 'Not used in this version of the API. For future use.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'A team member user record' })

export type UserRecordSchema = z.infer<typeof UserRecordSchema>
