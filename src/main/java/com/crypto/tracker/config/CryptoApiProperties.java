package com.crypto.tracker.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@Configuration
@ConfigurationProperties(prefix = "api")
public class CryptoApiProperties {
    private Coingecko coingecko = new Coingecko();
    private Coinpaprika coinpaprika = new Coinpaprika();
    private Dexscreener dexscreener = new Dexscreener();
    private Coinlore coinlore = new Coinlore();

    public Coingecko getCoingecko() { return coingecko; }
    public void setCoingecko(Coingecko coingecko) { this.coingecko = coingecko; }

    public Coinpaprika getCoinpaprika() { return coinpaprika; }
    public void setCoinpaprika(Coinpaprika coinpaprika) { this.coinpaprika = coinpaprika; }

    public Dexscreener getDexscreener() { return dexscreener; }
    public void setDexscreener(Dexscreener dexscreener) { this.dexscreener = dexscreener; }

    public Coinlore getCoinlore() { return coinlore; }
    public void setCoinlore(Coinlore coinlore) { this.coinlore = coinlore; }

    public static class Coingecko {
        private String base;
        public String getBase() { return base; }
        public void setBase(String base) { this.base = base; }
    }

    public static class Coinpaprika {
        private String base;
        public String getBase() { return base; }
        public void setBase(String base) { this.base = base; }
    }

    public static class Dexscreener {
        private String base;
        public String getBase() { return base; }
        public void setBase(String base) { this.base = base; }
    }

    public static class Coinlore {
        private String base;
        public String getBase() { return base; }
        public void setBase(String base) { this.base = base; }
    }
}
