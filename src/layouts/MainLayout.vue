
<script setup lang="ts">
import { Home, User, FolderOpen, Mail } from "@lucide/vue";
import { Button } from "@/components/ui/button";
</script>

<template>
  <div>
    <header class="navigation">
      <nav>
        <RouterLink to="/">
          <Home :size="16" />
          Home
        </RouterLink>

        <RouterLink to="/about">
          <User :size="16" />
          About
        </RouterLink>

        <RouterLink to="/works" class="nav-link">
          <FolderOpen :size="16" />
          Projects
        </RouterLink>

        <RouterLink to="/contact">
          <Button variant="outline" size="sm">
            <Mail :size="16" />
            Contact
          </Button>
        </RouterLink>
      </nav>
    </header>

    <RouterView />
  </div>
</template>

<style scoped>
.navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 8%;
}

.navigation nav {
  display: flex;
  align-items: center;
  gap: 30px;
}

.navigation a {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #222;
  text-decoration: none;
}

.navigation a:hover {
  opacity: 0.65;
}
</style>
