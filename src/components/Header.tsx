"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  InputBase,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";
import PersonOutline from "@mui/icons-material/PersonOutline";
import MenuBookOutlined from "@mui/icons-material/MenuBookOutlined";
import HomeRounded from "@mui/icons-material/HomeRounded";
import StorefrontOutlined from "@mui/icons-material/StorefrontOutlined";
import Brand from "@/components/Brand";

const mobileNavigation = [
  { label: "خانه", href: "/", icon: HomeRounded },
  { label: "کتاب‌ها", href: "/books", icon: MenuBookOutlined },
  { label: "ناشران", href: "/publishers", icon: StorefrontOutlined },
  { label: "سبد خرید", href: "/cart", icon: ShoppingCartOutlined },
  { label: "حساب من", href: "/account", icon: PersonOutline },
];

export default function Header() {
  const [q, setQ] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/books?q=${encodeURIComponent(q)}`);
  };

  return (
    <>
      <AppBar position="sticky" color="inherit" elevation={0} className="site-header">
        <Toolbar className="header-inner">
          <Brand />

          <Box component="nav" className="desktop-nav" aria-label="منوی اصلی">
            <Link href="/">خانه</Link>
            <Link href="/books">کتاب‌ها</Link>
            <Link href="/books?sort=new">تازه‌ترین کتاب‌ها</Link>
            <Link href="/publishers">برای ناشران</Link>
            <Link href="/about">درباره ما</Link>
          </Box>

          <form className="header-search" onSubmit={submit} role="search">
            <InputBase
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="جست‌وجوی کتاب، نویسنده یا ناشر..."
              inputProps={{ "aria-label": "جست‌وجوی کتاب، نویسنده یا ناشر" }}
            />
            <IconButton type="submit" aria-label="جست‌وجو"><SearchIcon /></IconButton>
          </form>

          <Box className="header-actions">
            <IconButton component={Link} href="/cart" aria-label="سبد خرید">
              <ShoppingCartOutlined />
            </IconButton>
            <Button component={Link} href="/account" startIcon={<PersonOutline />} variant="outlined" className="account-btn">
              حساب من
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="nav" className="mobile-bottom-nav" aria-label="منوی اصلی موبایل">
        {mobileNavigation.map(({ label, href, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link key={label} href={href} className={active ? "mobile-bottom-nav-item active" : "mobile-bottom-nav-item"} aria-current={active ? "page" : undefined}>
              <Icon className="mobile-bottom-nav-icon" />
              <span>{label}</span>
            </Link>
          );
        })}
      </Box>
    </>
  );
}
