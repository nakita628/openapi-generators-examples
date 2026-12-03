import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoogleCloudPolicytroubleshooterV1AccessTupleSchema,
  GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1IamTroubleshoot: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          accessTuple: v.pipe(
            GoogleCloudPolicytroubleshooterV1AccessTupleSchema,
            v.description(
              'The information to use for checking whether a principal has a permission for a resource.',
            ),
          ),
        }),
      ),
    )
    .output(GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
