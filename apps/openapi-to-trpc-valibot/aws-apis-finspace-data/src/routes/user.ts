import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateUserResponseSchema,
  DisableUserResponseSchema,
  EnableUserResponseSchema,
  GetUserResponseSchema,
  ListPermissionGroupsByUserResponseSchema,
  ResetUserPasswordResponseSchema,
  UpdateUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  postUser: t.procedure
    .input(
      v.object({
        emailAddress: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}/),
            v.minCodePoints(4),
            v.maxCodePoints(320),
          ),
          v.description(
            "The email address of the user that you want to register. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
          ),
        ),
        type: v.pipe(
          v.picklist(['SUPER_USER', 'APP_USER']),
          v.description(
            '<p>The option to indicate the type of user. Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The first name of the user that you want to register.'),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The last name of the user that you want to register.'),
          ),
        ),
        ApiAccess: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description(
              '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
            ),
          ),
        ),
        apiAccessPrincipalArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
              v.minCodePoints(20),
              v.maxCodePoints(2048),
            ),
            v.description(
              'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdDisable: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(DisableUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdEnable: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(EnableUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
      }),
    )
    .output(GetUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserId: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
        type: v.optional(
          v.pipe(
            v.picklist(['SUPER_USER', 'APP_USER']),
            v.description(
              '<p>The option to indicate the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code>– A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
            ),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The first name of the user.'),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The last name of the user.'),
          ),
        ),
        apiAccess: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description(
              '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
            ),
          ),
        ),
        apiAccessPrincipalArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
              v.minCodePoints(20),
              v.maxCodePoints(2048),
            ),
            v.description(
              'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(UpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPermissionGroupsMaxResults: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
        nextToken: v.optional(v.string()),
        maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      }),
    )
    .output(ListPermissionGroupsByUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdPassword: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(ResetUserPasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
