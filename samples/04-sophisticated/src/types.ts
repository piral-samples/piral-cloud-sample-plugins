export interface OpaConfig {
  policyUrl: string;
}

export interface FeedService {
  registerRule(name: string, evaluator: RuleEvaluator): void;
  unregisterRule(name: string): void;
  on(name: string, handler: (data: any) => void): void;
  off(name: string, handler: (data: any) => void): void;
  emit(name: string, data: any): void;
}

export type RuleEvaluator = (
  req: FeedServiceRequest,
  flag: any,
) => boolean | Promise<boolean>;

export interface BaseRequest {
  headers: any;
  feed?: any;
  query: any;
}

export interface FeedServiceRequest extends BaseRequest {
  fingerprint?: Buffer;
  opts?: Partial<{
    feedType: string;
    trail: Array<string>;
  }>;
  ctxCache: Record<string, any>;
  time: number;
  protocol: string;
  secure: boolean;
  ip: string;
  ips: Array<string>;
  subdomains: Array<string>;
  path: string;
  hostname: string;
  fresh: boolean;
  stale: boolean;
  cookies: any;
}
