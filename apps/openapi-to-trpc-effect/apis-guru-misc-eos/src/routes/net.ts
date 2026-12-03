import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const netRouter = t.router({
  postNetConnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.String.annotate({
            description: 'the endpoint to connect to expressed as either IP address or URL',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: '"already connected" or "added connection"' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetConnections: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({})))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            connecting: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'True if the peer is connecting, otherwise false',
              }),
            ),
            last_handshake: Schema.optionalKey(
              Schema.Struct({
                agent: Schema.optionalKey(Schema.String.annotate({ description: 'Agent name' })),
                chain_id: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                  ),
                ),
                generation: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Generation number',
                  }),
                ),
                head_id: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                  ),
                ),
                head_num: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Head number' }),
                ),
                key: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesKey,
                  ),
                ),
                last_irreversible_block_id: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                  ),
                ),
                last_irreversible_block_num: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Last irreversible block number',
                  }),
                ),
                network_version: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Incremental value above a computed base',
                  }),
                ),
                node_id: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                  ),
                ),
                os: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Operating system name' }),
                ),
                p2p_address: Schema.optionalKey(
                  Schema.String.annotate({ description: 'IP address or URL of the peer' }),
                ),
                sig: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesSig,
                  ),
                ),
                time: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesTime,
                  ),
                ),
                token: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                  ),
                ),
              }).annotate({
                description: 'Structure holding detailed information about the connection',
              }),
            ),
            peer: Schema.optionalKey(
              Schema.String.annotate({ description: 'The IP address or URL of the peer' }),
            ),
            syncing: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'True if the peer is syncing, otherwise false',
              }),
            ),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetDisconnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.String.annotate({
            description: 'the endpoint to disconnect from, expressed as either IP address or URL',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          description: '"connection removed" or "no known connection for host"',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.String.annotate({
            description:
              'the endpoint to get the status for, to expressed as either IP address or URL',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connecting: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if the peer is connecting, otherwise false',
            }),
          ),
          last_handshake: Schema.optionalKey(
            Schema.Struct({
              agent: Schema.optionalKey(Schema.String.annotate({ description: 'Agent name' })),
              chain_id: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                ),
              ),
              generation: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Generation number' }),
              ),
              head_id: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                ),
              ),
              head_num: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Head number' }),
              ),
              key: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(EOS|PUB_([RK]1|WA)_)[1-9A-HJ-NP-Za-km-z]+$/),
                ).annotate({ description: 'Base58 encoded EOSIO public key' }),
              ),
              last_irreversible_block_id: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                ),
              ),
              last_irreversible_block_num: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Last irreversible block number',
                }),
              ),
              network_version: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Incremental value above a computed base',
                }),
              ),
              node_id: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1net1statusPostResponses200ContentApplication1jsonSchemaPropertiesLastHandshakePropertiesToken,
                ),
              ),
              os: Schema.optionalKey(
                Schema.String.annotate({ description: 'Operating system name' }),
              ),
              p2p_address: Schema.optionalKey(
                Schema.String.annotate({ description: 'IP address or URL of the peer' }),
              ),
              sig: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^SIG_([RK]1|WA)_[1-9A-HJ-NP-Za-km-z]+$/),
                ).annotate({ description: 'Base58 encoded EOSIO cryptographic signature' }),
              ),
              time: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}.[0-9]{3}$/,
                  ),
                ).annotate({
                  description: 'Date/time string in the format YYYY-MM-DDTHH:MM:SS.sss',
                }),
              ),
              token: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9A-Fa-f]{64}$/))),
            }).annotate({
              description: 'Structure holding detailed information about the connection',
            }),
          ),
          peer: Schema.optionalKey(
            Schema.String.annotate({ description: 'The IP address or URL of the peer' }),
          ),
          syncing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if the peer is syncing, otherwise false',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
