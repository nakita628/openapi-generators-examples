import { os } from '@orpc/server'
import { JsonSuccessSchema } from '../components'

export const postMobilePushTestNotification = os
  .route({
    method: 'POST',
    path: '/mobile_push/test_notification',
    tags: ['mobile'],
    summary: 'Send a test notification to mobile device(s)',
    description:
      "Trigger sending a test push notification to the user's\nselected mobile device or all of their mobile devices.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 420).\nClients connecting to newer servers and with E2EE push\nnotifications support should use the\n[Send an E2EE test notification to mobile device(s)](/api/e2ee-test-notify)\nendpoint, as this endpoint will be removed in a future release.\n\nStarting with Zulip 8.0 (feature level 234), test\nnotifications sent via this endpoint use `test` rather than\n`test-by-device-token` in the `event` field. Also, as of this\nfeature level, all mobile push notifications now include a\n`realm_name` field.\n\nNew in Zulip 8.0 (feature level 217).\n",
    deprecated: true,
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMobilePushE2eeTestNotification = os
  .route({
    method: 'POST',
    path: '/mobile_push/e2ee/test_notification',
    tags: ['mobile'],
    summary: 'Send an E2EE test notification to mobile device(s)',
    description:
      "Trigger sending an end-to-end encrypted (E2EE) test push notification\nto the user's selected mobile device or all of their mobile devices.\n\n**Changes**: New in Zulip 11.0 (feature level 420).\n",
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMobilePushRegister = os
  .route({
    method: 'POST',
    path: '/mobile_push/register',
    tags: ['mobile'],
    summary: 'Register E2EE push device',
    description:
      "Register a device to receive end-to-end encrypted mobile push notifications,\nor update such a registration.\n\nTo perform an initial registration, clients must provide both the\npush key fields (`push_key` and `push_key_id`) and the token fields\n(`token_kind`, `token_id`, `bouncer_public_key`, and `encrypted_push_registration`).\n\nOnce registered, clients should use this endpoint to rotate `push_key` or\nFCM/APNs provided token:\n\n- **Rotate push key**: Provide only the push key fields.\n- **Rotate token**: Provide only the token fields.\n\nOn a successful registration, the server automatically removes\nany legacy push device registration with a matching token for\nthe user. For self-hosted servers, if removing the legacy\nregistration from the push notification bouncer fails (e.g.,\ndue to a network error), legacy notifications to that token\nwill continue until all of the user's legacy registrations\nhave been removed from the local server, at which point the\nserver will stop sending legacy notification requests to the\nbouncer entirely.\n\n**Changes**: In Zulip 12.0 (feature level 483),\nthe server began automatically removing legacy registrations\nwith a matching token on successful E2EE registration.\n\nIn Zulip 12.0 (feature level 468), the endpoint was significantly\nredesigned to support rotation of `push_key` and token provided by FCM/APNs.\n\nNew in Zulip 11.0 (feature level 406).\n",
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
