# Context API 적용 순서

prop drilling 코드를 Context API로 바꾸는 순서입니다.
`../prop-drilling/` 과 비교하면서 보면 좋습니다.

---

## 1단계. Context 만들기

`createContext`로 빈 Context를 생성합니다. 공유하고 싶은 값의 종류마다 하나씩 만듭니다.

```jsx
// src/contexts.jsx
import { createContext } from 'react';

const UserContext = createContext(null);
const ThemeContext = createContext(null);
```

> 💡 관심사가 다르면 Context를 분리하세요. (예: 유저 정보 vs 테마)
> 하나에 다 담으면, 테마만 바뀌어도 유저 소비 컴포넌트까지 리렌더됩니다.

---

## 2단계. Provider 컴포넌트 만들기

기존에 `App`이 가지고 있던 **state와 핸들러**를 Provider 안으로 옮깁니다.
그리고 그 값을 `value` prop으로 내려보냅니다.

```jsx
export function AppProvider({ children }) {
  const [user] = useState({ name: '김코딧', email: 'codeit@example.com' });
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  };

  return (
    <UserContext.Provider value={user}>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        {children}
      </ThemeContext.Provider>
    </UserContext.Provider>
  );
}
```

---

## 3단계. 커스텀 훅으로 감싸기 (선택이지만 강추)

`useContext(UserContext)`를 매번 쓰는 대신 `useUser()`처럼 짧은 훅을 만듭니다.

```jsx
export const useUser = () => useContext(UserContext);
export const useTheme = () => useContext(ThemeContext);
```

**장점**
- import가 짧아집니다.
- 나중에 Context 구조를 바꿔도 훅 내부만 고치면 됩니다.
- 에러 처리(“Provider 밖에서 썼음”)를 훅 안에서 공통으로 할 수 있습니다.

---

## 4단계. 최상위에서 Provider로 감싸기

`App.jsx`에서 전체 트리를 Provider로 감쌉니다.
이제 이 안의 **어떤 컴포넌트든** Context에 접근할 수 있습니다.

```jsx
// src/App.jsx
export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
```

---

## 5단계. props 삭제하기 (중간 컴포넌트 청소)

`Layout`, `Header`, `Main`, `Page` 처럼 **값을 쓰지 않고 그냥 넘기기만 하던**
중간 컴포넌트에서 props를 전부 제거합니다.

```jsx
// Before (prop drilling)
export default function Layout({ user, theme, toggleTheme }) {
  return (
    <>
      <Header user={user} theme={theme} />
      <Main user={user} theme={theme} toggleTheme={toggleTheme} />
    </>
  );
}

// After (context)
export default function Layout() {
  return (
    <>
      <Header />
      <Main />
    </>
  );
}
```

이 단계가 Context의 진짜 효과가 보이는 순간입니다.

---

## 6단계. 실제로 값을 쓰는 컴포넌트에서 훅 호출

값을 **직접 쓰는 컴포넌트**에서만 훅을 호출해서 꺼내 씁니다.

```jsx
// src/components/ProfileCard.jsx
export default function ProfileCard() {
  const user = useUser();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`card ${theme}`}>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <button onClick={toggleTheme}>테마 전환</button>
    </div>
  );
}
```

---

## 전체 순서 요약

1. `createContext()` 로 Context 만들기
2. state를 담을 `Provider` 컴포넌트 만들기
3. `useContext`를 감싸는 커스텀 훅 만들기
4. 최상위에서 Provider로 감싸기
5. 중간 컴포넌트들의 props 지우기
6. 값이 필요한 컴포넌트에서만 훅으로 꺼내 쓰기

---

## 언제 Context를 쓰면 좋을까?

- ✅ **여러 depth를 거쳐** 전달되는 값 (테마, 로그인 유저, 언어)
- ✅ 앱 전역에서 바뀌지 않거나 **드물게 바뀌는** 값
- ❌ 한두 단계만 내려가는 props → 그냥 prop으로 충분
- ❌ **자주 바뀌는 값**을 큰 Context에 넣으면 불필요한 리렌더 발생
  → 상태 관리 라이브러리(Zustand, Redux 등)를 고려

---

## 실행

```bash
npm install
npm run dev
```
