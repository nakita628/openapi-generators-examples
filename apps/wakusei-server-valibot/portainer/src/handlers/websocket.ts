import { os } from '@orpc/server'
import * as v from 'valibot'

export const getWebsocketAttach = os
  .route({
    method: 'GET',
    path: '/websocket/attach',
    tags: ['websocket'],
    summary: 'Attach a websocket',
    description:
      'If the nodeName query parameter is present, the request will be proxied to the underlying agent environment(endpoint).\nIf the nodeName query parameter is not specified, the request will be upgraded to the websocket protocol and\nan AttachStart operation HTTP request will be created and hijacked.\n**Access policy**: authenticated',
  })
  .input(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      nodeName: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebsocketExec = os
  .route({
    method: 'GET',
    path: '/websocket/exec',
    tags: ['websocket'],
    summary: 'Execute a websocket',
    description:
      'If the nodeName query parameter is present, the request will be proxied to the underlying agent environment(endpoint).\nIf the nodeName query parameter is not specified, the request will be upgraded to the websocket protocol and\nan ExecStart operation HTTP request will be created and hijacked.',
  })
  .input(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      nodeName: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebsocketKubernetesShell = os
  .route({
    method: 'GET',
    path: '/websocket/kubernetes-shell',
    tags: ['websocket'],
    summary: 'Execute a websocket on kubectl shell pod',
    description:
      'The request will be upgraded to the websocket protocol. The request will proxy input from the client to the pod via long-lived websocket connection.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebsocketPod = os
  .route({
    method: 'GET',
    path: '/websocket/pod',
    tags: ['websocket'],
    summary: 'Execute a websocket on pod',
    description:
      'The request will be upgraded to the websocket protocol.\n**Access policy**: authenticated',
  })
  .input(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      podName: v.string(),
      containerName: v.string(),
      command: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
