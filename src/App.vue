<script setup lang="ts">
import { RouterView } from 'vue-router'
import History from '@/components/History.vue'
</script>

<template>
  <div class="app">
    <header class="app-header">
      <h1>電卓アプリ</h1>
    </header>
    <main class="app-main">
      <div class="calculator-container">
        <RouterView />
      </div>
      <aside class="history-container">
        <History />
      </aside>
    </main>
  </div>
</template>

<style scoped>
/* 要件: 6.9 - レスポンシブレイアウト */
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
  padding: var(--spacing-md);
}

.app-header {
  text-align: center;
  color: white;
  margin-bottom: var(--spacing-xl);
}

.app-header h1 {
  font-size: 2rem;
  font-weight: 600;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
}

.calculator-container {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.history-container {
  width: 100%;
  min-height: 300px;
}

/* レスポンシブデザイン (要件: 6.9) */
/* タブレット: 768px以上 */
@media (min-width: 768px) {
  .app {
    padding: var(--spacing-xl);
  }

  .app-header h1 {
    font-size: 2.5rem;
  }

  .app-main {
    gap: var(--spacing-xl);
  }

  .history-container {
    min-height: 400px;
  }
}

/* デスクトップ: 1024px以上 */
@media (min-width: 1024px) {
  .app-main {
    flex-direction: row;
    align-items: flex-start;
  }

  .calculator-container {
    flex: 1;
    max-width: 500px;
  }

  .history-container {
    flex: 0 0 350px;
    max-width: 350px;
    min-height: 600px;
  }
}

/* 大画面デスクトップ: 1440px以上 */
@media (min-width: 1440px) {
  .app-main {
    max-width: 1400px;
  }

  .calculator-container {
    max-width: 600px;
  }

  .history-container {
    flex: 0 0 400px;
    max-width: 400px;
  }
}

/* アクセシビリティ: 高コントラストモード */
@media (prefers-contrast: high) {
  .app-header h1 {
    text-shadow: none;
  }
}
</style>
