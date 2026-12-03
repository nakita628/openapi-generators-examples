import { initTRPC } from '@trpc/server'
import { XAmzTargetSSMContactsAcceptPageRouter } from './x-amz-target-ssm-contacts-accept-page'
import { XAmzTargetSSMContactsActivateContactChannelRouter } from './x-amz-target-ssm-contacts-activate-contact-channel'
import { XAmzTargetSSMContactsCreateContactRouter } from './x-amz-target-ssm-contacts-create-contact'
import { XAmzTargetSSMContactsCreateContactChannelRouter } from './x-amz-target-ssm-contacts-create-contact-channel'
import { XAmzTargetSSMContactsCreateRotationRouter } from './x-amz-target-ssm-contacts-create-rotation'
import { XAmzTargetSSMContactsCreateRotationOverrideRouter } from './x-amz-target-ssm-contacts-create-rotation-override'
import { XAmzTargetSSMContactsDeactivateContactChannelRouter } from './x-amz-target-ssm-contacts-deactivate-contact-channel'
import { XAmzTargetSSMContactsDeleteContactRouter } from './x-amz-target-ssm-contacts-delete-contact'
import { XAmzTargetSSMContactsDeleteContactChannelRouter } from './x-amz-target-ssm-contacts-delete-contact-channel'
import { XAmzTargetSSMContactsDeleteRotationRouter } from './x-amz-target-ssm-contacts-delete-rotation'
import { XAmzTargetSSMContactsDeleteRotationOverrideRouter } from './x-amz-target-ssm-contacts-delete-rotation-override'
import { XAmzTargetSSMContactsDescribeEngagementRouter } from './x-amz-target-ssm-contacts-describe-engagement'
import { XAmzTargetSSMContactsDescribePageRouter } from './x-amz-target-ssm-contacts-describe-page'
import { XAmzTargetSSMContactsGetContactRouter } from './x-amz-target-ssm-contacts-get-contact'
import { XAmzTargetSSMContactsGetContactChannelRouter } from './x-amz-target-ssm-contacts-get-contact-channel'
import { XAmzTargetSSMContactsGetContactPolicyRouter } from './x-amz-target-ssm-contacts-get-contact-policy'
import { XAmzTargetSSMContactsGetRotationRouter } from './x-amz-target-ssm-contacts-get-rotation'
import { XAmzTargetSSMContactsGetRotationOverrideRouter } from './x-amz-target-ssm-contacts-get-rotation-override'
import { XAmzTargetSSMContactsListContactChannelsRouter } from './x-amz-target-ssm-contacts-list-contact-channels'
import { XAmzTargetSSMContactsListContactsRouter } from './x-amz-target-ssm-contacts-list-contacts'
import { XAmzTargetSSMContactsListEngagementsRouter } from './x-amz-target-ssm-contacts-list-engagements'
import { XAmzTargetSSMContactsListPageReceiptsRouter } from './x-amz-target-ssm-contacts-list-page-receipts'
import { XAmzTargetSSMContactsListPageResolutionsRouter } from './x-amz-target-ssm-contacts-list-page-resolutions'
import { XAmzTargetSSMContactsListPagesByContactRouter } from './x-amz-target-ssm-contacts-list-pages-by-contact'
import { XAmzTargetSSMContactsListPagesByEngagementRouter } from './x-amz-target-ssm-contacts-list-pages-by-engagement'
import { XAmzTargetSSMContactsListPreviewRotationShiftsRouter } from './x-amz-target-ssm-contacts-list-preview-rotation-shifts'
import { XAmzTargetSSMContactsListRotationOverridesRouter } from './x-amz-target-ssm-contacts-list-rotation-overrides'
import { XAmzTargetSSMContactsListRotationShiftsRouter } from './x-amz-target-ssm-contacts-list-rotation-shifts'
import { XAmzTargetSSMContactsListRotationsRouter } from './x-amz-target-ssm-contacts-list-rotations'
import { XAmzTargetSSMContactsListTagsForResourceRouter } from './x-amz-target-ssm-contacts-list-tags-for-resource'
import { XAmzTargetSSMContactsPutContactPolicyRouter } from './x-amz-target-ssm-contacts-put-contact-policy'
import { XAmzTargetSSMContactsSendActivationCodeRouter } from './x-amz-target-ssm-contacts-send-activation-code'
import { XAmzTargetSSMContactsStartEngagementRouter } from './x-amz-target-ssm-contacts-start-engagement'
import { XAmzTargetSSMContactsStopEngagementRouter } from './x-amz-target-ssm-contacts-stop-engagement'
import { XAmzTargetSSMContactsTagResourceRouter } from './x-amz-target-ssm-contacts-tag-resource'
import { XAmzTargetSSMContactsUntagResourceRouter } from './x-amz-target-ssm-contacts-untag-resource'
import { XAmzTargetSSMContactsUpdateContactRouter } from './x-amz-target-ssm-contacts-update-contact'
import { XAmzTargetSSMContactsUpdateContactChannelRouter } from './x-amz-target-ssm-contacts-update-contact-channel'
import { XAmzTargetSSMContactsUpdateRotationRouter } from './x-amz-target-ssm-contacts-update-rotation'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetSSMContactsAcceptPage: XAmzTargetSSMContactsAcceptPageRouter,
  XAmzTargetSSMContactsActivateContactChannel: XAmzTargetSSMContactsActivateContactChannelRouter,
  XAmzTargetSSMContactsCreateContact: XAmzTargetSSMContactsCreateContactRouter,
  XAmzTargetSSMContactsCreateContactChannel: XAmzTargetSSMContactsCreateContactChannelRouter,
  XAmzTargetSSMContactsCreateRotation: XAmzTargetSSMContactsCreateRotationRouter,
  XAmzTargetSSMContactsCreateRotationOverride: XAmzTargetSSMContactsCreateRotationOverrideRouter,
  XAmzTargetSSMContactsDeactivateContactChannel:
    XAmzTargetSSMContactsDeactivateContactChannelRouter,
  XAmzTargetSSMContactsDeleteContact: XAmzTargetSSMContactsDeleteContactRouter,
  XAmzTargetSSMContactsDeleteContactChannel: XAmzTargetSSMContactsDeleteContactChannelRouter,
  XAmzTargetSSMContactsDeleteRotation: XAmzTargetSSMContactsDeleteRotationRouter,
  XAmzTargetSSMContactsDeleteRotationOverride: XAmzTargetSSMContactsDeleteRotationOverrideRouter,
  XAmzTargetSSMContactsDescribeEngagement: XAmzTargetSSMContactsDescribeEngagementRouter,
  XAmzTargetSSMContactsDescribePage: XAmzTargetSSMContactsDescribePageRouter,
  XAmzTargetSSMContactsGetContact: XAmzTargetSSMContactsGetContactRouter,
  XAmzTargetSSMContactsGetContactChannel: XAmzTargetSSMContactsGetContactChannelRouter,
  XAmzTargetSSMContactsGetContactPolicy: XAmzTargetSSMContactsGetContactPolicyRouter,
  XAmzTargetSSMContactsGetRotation: XAmzTargetSSMContactsGetRotationRouter,
  XAmzTargetSSMContactsGetRotationOverride: XAmzTargetSSMContactsGetRotationOverrideRouter,
  XAmzTargetSSMContactsListContactChannels: XAmzTargetSSMContactsListContactChannelsRouter,
  XAmzTargetSSMContactsListContacts: XAmzTargetSSMContactsListContactsRouter,
  XAmzTargetSSMContactsListEngagements: XAmzTargetSSMContactsListEngagementsRouter,
  XAmzTargetSSMContactsListPageReceipts: XAmzTargetSSMContactsListPageReceiptsRouter,
  XAmzTargetSSMContactsListPageResolutions: XAmzTargetSSMContactsListPageResolutionsRouter,
  XAmzTargetSSMContactsListPagesByContact: XAmzTargetSSMContactsListPagesByContactRouter,
  XAmzTargetSSMContactsListPagesByEngagement: XAmzTargetSSMContactsListPagesByEngagementRouter,
  XAmzTargetSSMContactsListPreviewRotationShifts:
    XAmzTargetSSMContactsListPreviewRotationShiftsRouter,
  XAmzTargetSSMContactsListRotationOverrides: XAmzTargetSSMContactsListRotationOverridesRouter,
  XAmzTargetSSMContactsListRotationShifts: XAmzTargetSSMContactsListRotationShiftsRouter,
  XAmzTargetSSMContactsListRotations: XAmzTargetSSMContactsListRotationsRouter,
  XAmzTargetSSMContactsListTagsForResource: XAmzTargetSSMContactsListTagsForResourceRouter,
  XAmzTargetSSMContactsPutContactPolicy: XAmzTargetSSMContactsPutContactPolicyRouter,
  XAmzTargetSSMContactsSendActivationCode: XAmzTargetSSMContactsSendActivationCodeRouter,
  XAmzTargetSSMContactsStartEngagement: XAmzTargetSSMContactsStartEngagementRouter,
  XAmzTargetSSMContactsStopEngagement: XAmzTargetSSMContactsStopEngagementRouter,
  XAmzTargetSSMContactsTagResource: XAmzTargetSSMContactsTagResourceRouter,
  XAmzTargetSSMContactsUntagResource: XAmzTargetSSMContactsUntagResourceRouter,
  XAmzTargetSSMContactsUpdateContact: XAmzTargetSSMContactsUpdateContactRouter,
  XAmzTargetSSMContactsUpdateContactChannel: XAmzTargetSSMContactsUpdateContactChannelRouter,
  XAmzTargetSSMContactsUpdateRotation: XAmzTargetSSMContactsUpdateRotationRouter,
})
