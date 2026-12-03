import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateExtensionSecretResponseSchema,
  GetExtensionConfigurationSegmentResponseSchema,
  GetExtensionLiveChannelsResponseSchema,
  GetExtensionSecretsResponseSchema,
  GetExtensionTransactionsResponseSchema,
  GetExtensionsResponseSchema,
  GetReleasedExtensionsResponseSchema,
  SendExtensionPubSubMessageBodySchema,
  SetExtensionConfigurationSegmentBodySchema,
} from '../components'

export const getExtensionsTransactions = os
  .route({
    method: 'GET',
    path: '/extensions/transactions',
    tags: ['Bits'],
    summary: 'Gets an extension’s list of transactions.',
    description:
      'Gets an extension’s list of transactions. A transaction records the exchange of a currency (for example, Bits) for a digital product.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
    successDescription: 'Successfully retrieved the list of transactions.',
  })
  .input(
    v.object({
      extension_id: v.string(),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      after: v.optional(v.string()),
    }),
  )
  .output(GetExtensionTransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtensionsConfigurations = os
  .route({
    method: 'GET',
    path: '/extensions/configurations',
    tags: ['Extensions'],
    summary: 'Gets the specified configuration segment from the specified extension.',
    description:
      'Gets the specified configuration segment from the specified extension.\n\n**Rate Limits**: You may retrieve each segment a maximum of 20 times per minute.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
    successDescription: 'Successfully retrieved the configurations.',
  })
  .input(
    v.object({
      broadcaster_id: v.optional(v.string()),
      extension_id: v.string(),
      segment: v.picklist(['broadcaster', 'developer', 'global']),
    }),
  )
  .output(GetExtensionConfigurationSegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtensionsConfigurations = os
  .route({
    method: 'PUT',
    path: '/extensions/configurations',
    tags: ['Extensions'],
    summary: 'Updates a configuration segment.',
    description:
      'Updates a configuration segment. The segment is limited to 5 KB. Extensions that are active on a channel do not receive the updated configuration.\n\n**Rate Limits**: You may update the configuration a maximum of 20 times per minute.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
    successStatus: 204,
    successDescription:
      'Successfully updated the configuration.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X PUT \'https://api.twitch.tv/helix/extensions/configurations\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "extension_id": "uo6dggojyb8d6soh92zknwmi5ej1q2",\n  "segment": "global",\n  "version": "0.0.1",\n  "content": "hello config!"\n}\'\n```',
  })
  .input(SetExtensionConfigurationSegmentBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtensionsRequiredConfiguration = os
  .route({
    method: 'PUT',
    path: '/extensions/required_configuration',
    tags: ['Extensions'],
    summary: 'Updates the extension’s required_configuration string.',
    description:
      'Updates the extension’s required\\_configuration string. Use this endpoint if your extension requires the broadcaster to configure the extension before activating it (to require configuration, you must select **Custom/My Own Service** in Extension [Capabilities](https://dev.twitch.tv/docs/extensions/life-cycle/#capabilities)). For more information, see [Required Configurations](https://dev.twitch.tv/docs/extensions/building#required-configurations) and [Setting Required Configuration](https://dev.twitch.tv/docs/extensions/building#setting-required-configuration-with-the-configuration-service-optional).\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an EBS. For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). Set the `role` field to _external_ and the `user_id` field to the ID of the user that owns the extension.',
    successStatus: 204,
    successDescription:
      'Successfully updated the extension’s required\\_configuration string.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X PUT \'https://api.twitch.tv/helix/extensions/required_configuration?broadcaster_id=274637212\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "required_configuration": "RCS",\n  "extension_id": "uo6dggojyb8d6soh92zknwmi5ej1q2",\n  "extension_version": "0.0.1"\n}\'\n```',
  })
  .input(
    v.object({
      broadcaster_id: v.string(),
      extension_id: v.pipe(v.string(), v.description('The ID of the extension to update.')),
      extension_version: v.pipe(
        v.string(),
        v.description('The version of the extension to update.'),
      ),
      required_configuration: v.pipe(
        v.string(),
        v.description('The required\\_configuration string to use with the extension.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtensionsPubsub = os
  .route({
    method: 'POST',
    path: '/extensions/pubsub',
    tags: ['Extensions'],
    summary: 'Sends a message to one or more viewers.',
    description:
      'Sends a message to one or more viewers. You can send messages to a specific channel or to all channels where your extension is active. This endpoint uses the same mechanism as the [send](https://dev.twitch.tv/docs/extensions/reference#send) JavaScript helper function used to send messages.\n\n**Rate Limits**: You may send a maximum of 100 messages per minute per combination of extension client ID and broadcaster ID.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)) along with the `channel_id` and `pubsub_perms` fields. The `role` field must be set to _external_.\n\nTo send the message to a specific channel, set the `channel_id` field in the JWT to the channel’s ID and set the `pubsub_perms.send` array to _broadcast_.\n\n```\n{\n  "exp": 1503343947,\n  "user_id": "27419011",\n  "role": "external",\n  "channel_id": "27419011",\n  "pubsub_perms": {\n    "send":[\n      "broadcast"\n    ]\n  }\n}\n\n```\n\nTo send the message to all channels on which your extension is active, set the `channel_id` field to _all_ and set the `pubsub_perms.send` array to _global_.\n\n```\n{\n  "exp": 1503343947,\n  "user_id": "27419011",\n  "role": "external",\n  "channel_id": "all",\n  "pubsub_perms": {\n    "send":[\n      "global"\n    ]\n  }\n}\n\n```',
    successStatus: 204,
    successDescription:
      'Successfully sent the message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/extensions/pubsub\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "message": "hello world!",\n  "broadcaster_id": "141981764",\n  "target": ["broadcast"]\n}\'\n```',
  })
  .input(SendExtensionPubSubMessageBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtensionsLive = os
  .route({
    method: 'GET',
    path: '/extensions/live',
    tags: ['Extensions'],
    summary:
      'Gets a list of broadcasters that are streaming live and have installed or activated the extension.',
    description:
      'Gets a list of broadcasters that are streaming live and have installed or activated the extension.\n\nIt may take a few minutes for the list to include or remove broadcasters that have recently gone live or stopped broadcasting.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    successDescription: 'Successfully retrieved the list of broadcasters.',
  })
  .input(
    v.object({
      extension_id: v.string(),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      after: v.optional(v.string()),
    }),
  )
  .output(GetExtensionLiveChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtensionsJwtSecrets = os
  .route({
    method: 'GET',
    path: '/extensions/jwt/secrets',
    tags: ['Extensions'],
    summary: 'Gets an extension’s list of shared secrets.',
    description:
      'Gets an extension’s list of shared secrets.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
    successDescription: 'Successfully retrieved the list of secrets.',
  })
  .output(GetExtensionSecretsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtensionsJwtSecrets = os
  .route({
    method: 'POST',
    path: '/extensions/jwt/secrets',
    tags: ['Extensions'],
    summary: 'Creates a shared secret used to sign and verify JWT tokens.',
    description:
      'Creates a shared secret used to sign and verify JWT tokens. Creating a new secret removes the current secrets from service. Use this function only when you are ready to use the new secret it returns.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
    successDescription: 'Successfully created the new secret.',
  })
  .input(
    v.object({
      extension_id: v.string(),
      delay: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(CreateExtensionSecretResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtensionsChat = os
  .route({
    method: 'POST',
    path: '/extensions/chat',
    tags: ['Extensions'],
    summary: 'Sends a message to the specified broadcaster’s chat room.',
    description:
      'Sends a message to the specified broadcaster’s chat room. The extension’s name is used as the username for the message in the chat room. To send a chat message, your extension must enable **Chat Capabilities** (under your extension’s **Capabilities** tab).\n\n**Rate Limits**: You may send a maximum of 12 messages per minute per channel.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role` and `user_id` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
    successStatus: 204,
    successDescription:
      'Successfully sent the chat message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/extensions/chat?broadcaster_id=237757755\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "text": "Hello",\n  "extension_id": "uo6dggojyb8d6soh92zknwmi5ej1q2",\n  "extension_version": "0.0.9"\n}\n```',
  })
  .input(
    v.object({
      broadcaster_id: v.string(),
      text: v.pipe(
        v.string(),
        v.description('The message. The message may contain a maximum of 280 characters.'),
      ),
      extension_id: v.pipe(
        v.string(),
        v.description('The ID of the extension that’s sending the chat message.'),
      ),
      extension_version: v.pipe(v.string(), v.description('The extension’s version number.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtensions = os
  .route({
    method: 'GET',
    path: '/extensions',
    tags: ['Extensions'],
    summary: 'Gets information about an extension.',
    description:
      'Gets information about an extension.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role` field (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)), and the `role` field must be set to _external_.',
    successDescription: 'Successfully retrieved the list of extensions.',
  })
  .input(v.object({ extension_id: v.string(), extension_version: v.optional(v.string()) }))
  .output(GetExtensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtensionsReleased = os
  .route({
    method: 'GET',
    path: '/extensions/released',
    tags: ['Extensions'],
    summary: 'Gets information about a released extension.',
    description:
      'Gets information about a released extension. Returns the extension if its `state` is Released.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    successDescription: 'Successfully retrieved the extension.',
  })
  .input(v.object({ extension_id: v.string(), extension_version: v.optional(v.string()) }))
  .output(GetReleasedExtensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
