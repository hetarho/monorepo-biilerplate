# Monorepo Boilerplate

이 프로젝트는 Turborepo와 pnpm을 사용한 모노레포 아키텍처의 보일러플레이트입니다. Express.js, React, Flutter 애플리케이션과 공유 패키지들을 포함한 풀스택 개발 환경을 제공합니다.

## 🏗️ 모노레포 아키텍처

```
┌─────────────────────────────────────────────────────────────┐
│                    Monorepo Root                            │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │   Turborepo     │  │      pnpm       │  │   Protocol │ │
│  │   (Build)       │  │  (Package)      │  │   Buffers  │ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
                                │
                ┌───────────────┼───────────────┐
                │               │               │
        ┌───────▼───────┐ ┌─────▼─────┐ ┌─────▼─────┐
        │    Apps       │ │ Packages  │ │   Proto   │
        │               │ │           │ │           │
        │ ┌───────────┐ │ │ ┌───────┐  │ │ ┌───────┐ │
        │ │ Express   │ │ │ │ Core  │  │ │ │Shared │ │
        │ │ (Backend) │ │ │ │Utils  │  │ │ │Types  │ │
        │ └───────────┘ │ │ └───────┘  │ │ └───────┘ │
        │ ┌───────────┐ │ │           │ │ ┌───────┐ │
        │ │Express-BFF│ │ │           │ │ │Internal│ │
        │ │(BFF API)  │ │ │           │ │ │Services│ │
        │ └───────────┘ │ │           │ │ └───────┘ │
        │ ┌───────────┐ │ │           │ │ ┌───────┐ │
        │ │  React    │ │ │           │ │ │External│ │
        │ │(Frontend) │ │ │           │ │ │Services│ │
        │ └───────────┘ │ │           │ │ └───────┘ │
        │ ┌───────────┐ │ │           │ │           │
        │ │  Flutter  │ │ │           │ │           │
        │ │ (Mobile)  │ │ │           │ │           │
        │ └───────────┘ │ │           │ │           │
        └───────────────┘ └───────────┘ └───────────┘
                │               │               │
                └───────────────┼───────────────┘
                                │
                    ┌───────────▼───────────┐
                    │   Connect RPC        │
                    │  (Type-safe API)     │
                    └───────────────────────┘
```

## 🚀 기술 스택

### 프론트엔드
- **React** - UI 라이브러리
- **Vite** - 빌드 도구
- **TypeScript** - 타입 안전성
- **Tailwind CSS** - 스타일링
- **TanStack Query** - 서버 상태 관리
- **Connect RPC** - 타입 안전한 API 통신

### 백엔드
- **Express.js** - 웹 프레임워크
- **TypeScript** - 타입 안전성
- **Connect RPC** - gRPC-Web 호환 RPC 프레임워크
- **Protocol Buffers** - API 스키마 정의

### 모바일
- **Flutter** - 크로스 플랫폼 모바일 개발

### 개발 도구
- **Turborepo** - 모노레포 빌드 시스템
- **pnpm** - 패키지 매니저
- **Protocol Buffers** - API 스키마 정의
- **ESLint** - 코드 린팅
- **Prettier** - 코드 포맷팅

## 📦 패키지 구조

### Apps (애플리케이션)
- **express**: 메인 백엔드 서버
- **express-bff**: 프론트엔드를 위한 BFF 서버
- **react**: React 웹 애플리케이션
- **flutter**: Flutter 모바일 애플리케이션

### Packages (공유 패키지)
- **@monorepo-boilerplate/core**: 핵심 유틸리티 및 상수

## 🛠️ 개발 환경 설정

### 필수 요구사항
- Node.js 18+
- pnpm 8+
- Flutter SDK (Flutter 앱 개발 시)

### 설치 및 실행

```bash
# 의존성 설치
pnpm install

# 모든 앱 개발 서버 실행
pnpm dev

# 특정 앱만 실행
pnpm react:dev        # React 앱
pnpm express:dev      # Express 서버
pnpm express-bff:dev  # BFF 서버
pnpm flutter:dev      # Flutter 앱

# Protocol Buffers 코드 생성
pnpm proto:generate

# 빌드
pnpm build

# 린팅
pnpm lint

# 포맷팅
pnpm format
```

## 🔧 주요 스크립트

```bash
# 개발
pnpm dev                    # 모든 앱 개발 서버 실행
pnpm react:dev             # React 앱만 실행
pnpm express:dev            # Express 서버만 실행
pnpm express-bff:dev      # BFF 서버만 실행
pnpm flutter:dev            # Flutter 앱만 실행

# 빌드
pnpm build                  # 모든 앱 빌드
pnpm turbo run build --filter=react  # React 앱만 빌드

# 코드 품질
pnpm lint                   # 린팅
pnpm format                 # 포맷팅
pnpm typecheck             # 타입 체크

# Protocol Buffers
pnpm proto:generate         # 모든 앱의 proto 파일 생성
pnpm proto:generate:react   # React 앱 proto 파일만 생성
```

## 🏛️ 아키텍처 패턴

### Feature-Sliced Design (FSD)
React 앱은 Feature-Sliced Design 아키텍처를 따릅니다:

- **app/**: 앱 설정, 프로바이더, 라우팅
- **pages/**: 페이지 컴포넌트
- **widgets/**: 재사용 가능한 위젯
- **features/**: 비즈니스 기능
- **entities/**: 비즈니스 엔티티
- **shared/**: 공유 라이브러리

### Protocol Buffers 통신
- **shared/**: 공유 타입 정의
- **internal/**: 내부 서비스 정의
- **external/**: 외부 서비스 정의

### BFF 패턴
- **express**: 메인 백엔드 서비스
- **express-bff**: 프론트엔드 전용 API 서버

## 🔄 개발 워크플로우

1. **Protocol Buffers 수정** → `pnpm proto:generate`
2. **공유 패키지 수정** → 자동으로 의존하는 앱들이 재빌드
3. **앱별 개발** → `pnpm [app]:dev`
4. **전체 빌드** → `pnpm build`

## 📝 추가 정보

- **Turborepo**: 캐싱과 병렬 실행으로 빌드 성능 최적화
- **pnpm**: 효율적인 패키지 관리
- **Connect RPC**: 타입 안전한 API 통신
- **Protocol Buffers**: 언어 중립적인 API 스키마

이 보일러플레이트를 사용하여 확장 가능하고 유지보수가 쉬운 풀스택 애플리케이션을 개발할 수 있습니다.
