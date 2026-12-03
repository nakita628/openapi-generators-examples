import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  DeleteThingShadowResponseSchema,
  GetRetainedMessageResponseSchema,
  GetThingShadowResponseSchema,
  ListNamedShadowsForThingResponseSchema,
  ListRetainedMessagesResponseSchema,
  UpdateThingShadowResponseSchema,
} from './components'

export const contract = {
  getThingsThingNameShadow: oc
    .route({
      method: 'GET',
      path: '/things/{thingName}/shadow',
      description:
        '<p>Gets the shadow for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetThingShadow</a> action.</p> <p>For more information, see <a href="http://docs.aws.amazon.com/iot/latest/developerguide/API_GetThingShadow.html">GetThingShadow</a> in the IoT Developer Guide.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        name: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
      }),
    )
    .output(GetThingShadowResponseSchema),
  postThingsThingNameShadow: oc
    .route({
      method: 'POST',
      path: '/things/{thingName}/shadow',
      description:
        '<p>Updates the shadow for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateThingShadow</a> action.</p> <p>For more information, see <a href="http://docs.aws.amazon.com/iot/latest/developerguide/API_UpdateThingShadow.html">UpdateThingShadow</a> in the IoT Developer Guide.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        name: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
        payload: v.pipe(v.string(), v.description('The state information, in JSON format.')),
      }),
    )
    .output(UpdateThingShadowResponseSchema),
  deleteThingsThingNameShadow: oc
    .route({
      method: 'DELETE',
      path: '/things/{thingName}/shadow',
      description:
        '<p>Deletes the shadow for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteThingShadow</a> action.</p> <p>For more information, see <a href="http://docs.aws.amazon.com/iot/latest/developerguide/API_DeleteThingShadow.html">DeleteThingShadow</a> in the IoT Developer Guide.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        name: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
      }),
    )
    .output(DeleteThingShadowResponseSchema),
  getRetainedMessageTopic: oc
    .route({
      method: 'GET',
      path: '/retainedMessage/{topic}',
      description:
        '<p>Gets the details of a single retained message for the specified topic.</p> <p>This action returns the message payload of the retained message, which can incur messaging costs. To list only the topic names of the retained messages, call <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_iotdata_ListRetainedMessages.html">ListRetainedMessages</a>.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiotfleethubfordevicemanagement.html#awsiotfleethubfordevicemanagement-actions-as-permissions">GetRetainedMessage</a> action.</p> <p>For more information about messaging costs, see <a href="http://aws.amazon.com/iot-core/pricing/#Messaging">Amazon Web Services IoT Core pricing - Messaging</a>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ topic: v.string() }))
    .output(GetRetainedMessageResponseSchema),
  getApiThingsShadowListNamedShadowsForThingThingName: oc
    .route({
      method: 'GET',
      path: '/api/things/shadow/ListNamedShadowsForThing/{thingName}',
      description:
        '<p>Lists the shadows for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListNamedShadowsForThing</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
      }),
    )
    .output(ListNamedShadowsForThingResponseSchema),
  getRetainedMessage: oc
    .route({
      method: 'GET',
      path: '/retainedMessage',
      description:
        '<p>Lists summary information about the retained messages stored for the account.</p> <p>This action returns only the topic names of the retained messages. It doesn\'t return any message payloads. Although this action doesn\'t return a message payload, it can still incur messaging costs.</p> <p>To get the message payload of a retained message, call <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_iotdata_GetRetainedMessage.html">GetRetainedMessage</a> with the topic name of the retained message.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiotfleethubfordevicemanagement.html#awsiotfleethubfordevicemanagement-actions-as-permissions">ListRetainedMessages</a> action.</p> <p>For more information about messaging costs, see <a href="http://aws.amazon.com/iot-core/pricing/#Messaging">Amazon Web Services IoT Core pricing - Messaging</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
        ),
      }),
    )
    .output(ListRetainedMessagesResponseSchema),
  postTopicsTopic: oc
    .route({
      method: 'POST',
      path: '/topics/{topic}',
      description:
        '<p>Publishes an MQTT message.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">Publish</a> action.</p> <p>For more information about MQTT messages, see <a href="http://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html">MQTT Protocol</a> in the IoT Developer Guide.</p> <p>For more information about messaging costs, see <a href="http://aws.amazon.com/iot-core/pricing/#Messaging">Amazon Web Services IoT Core pricing - Messaging</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        topic: v.string(),
        qos: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1),
          ),
        ),
        retain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        contentType: v.optional(v.string()),
        responseTopic: v.optional(v.string()),
        messageExpiry: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
            ),
          ),
        ),
      }),
    ),
}
