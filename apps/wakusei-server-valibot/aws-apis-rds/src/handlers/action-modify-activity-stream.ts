import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyActivityStream = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyActivityStream',
    description:
      '<p>Changes the audit policy state of a database activity stream to either locked (default) or unlocked. A locked policy is read-only, whereas an unlocked policy is read/write. If your activity stream is started and locked, you can unlock it, customize your audit policy, and then lock your activity stream. Restarting the activity stream isn\'t required. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.Modifying.html"> Modifying a database activity stream</a> in the <i>Amazon RDS User Guide</i>. </p> <p>This operation is supported for RDS for Oracle and Microsoft SQL Server.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.optional(v.string()),
      AuditPolicyState: v.optional(v.picklist(['locked', 'unlocked'])),
      Action: v.literal('ModifyActivityStream'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyActivityStream = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyActivityStream',
    description:
      '<p>Changes the audit policy state of a database activity stream to either locked (default) or unlocked. A locked policy is read-only, whereas an unlocked policy is read/write. If your activity stream is started and locked, you can unlock it, customize your audit policy, and then lock your activity stream. Restarting the activity stream isn\'t required. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.Modifying.html"> Modifying a database activity stream</a> in the <i>Amazon RDS User Guide</i>. </p> <p>This operation is supported for RDS for Oracle and Microsoft SQL Server.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ModifyActivityStream'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
